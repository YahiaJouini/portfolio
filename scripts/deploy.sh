#!/usr/bin/env bash
# Builds the site on this PC and deploys it.
# Only code is sent: data.db, media and .env on the server are never touched.
#
# Needs .env.deploy (not committed) with DEPLOY_HOST, DEPLOY_KEY, DEPLOY_DIR.
set -euo pipefail

cd "$(dirname "$0")/.."
source .env.deploy
BUILD_DIR="${XDG_CACHE_HOME:-$HOME/.cache}/portfolio-deploy"
SSH="ssh -i $DEPLOY_KEY -o IdentitiesOnly=yes -o BatchMode=yes"

grep -q '^NEXT_PUBLIC_BASE_URL=https://' .env || {
   echo "NEXT_PUBLIC_BASE_URL in .env must be the live https URL" >&2
   exit 1
}

echo "==> Preparing build folder"
mkdir -p "$BUILD_DIR"
chmod 700 "$BUILD_DIR"
rsync -a --delete \
   --exclude .git --exclude .next --exclude node_modules --exclude media \
   --exclude 'temp-*' --exclude '*.tsbuildinfo' --exclude 'data.db*' \
   ./ "$BUILD_DIR/"

# pages are generated from the database, so build with a copy of the live one
echo "==> Copying the live database (read only)"
$SSH "$DEPLOY_HOST" "cd '$DEPLOY_DIR' && sqlite3 data.db \".backup '/tmp/portfolio-build.db'\""
rsync -a --remove-source-files -e "$SSH" "$DEPLOY_HOST:/tmp/portfolio-build.db" "$BUILD_DIR/data.db"

for file in migrations/2*.ts; do
   name="$(basename "$file" .ts)"
   if [ "$(sqlite3 "$BUILD_DIR/data.db" "select count(*) from payload_migrations where name = '$name'")" = 0 ]; then
      echo "Migration $name is not applied to the live database. Apply it first." >&2
      exit 1
   fi
done

echo "==> Building"
(
   cd "$BUILD_DIR"
   bun install --frozen-lockfile
   DATABASE_URI=file:data.db NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 bun run build
)

echo "==> Uploading"
rsync -az --delete --exclude cache -e "$SSH" "$BUILD_DIR/.next/" "$DEPLOY_HOST:$DEPLOY_DIR/.next.new/"
rsync -az --delete -e "$SSH" "$BUILD_DIR/public/" "$DEPLOY_HOST:$DEPLOY_DIR/public/"
rsync -azR -e "$SSH" package.json bun.lock next.config.ts tsconfig.json \
   ecosystem.config.cjs src/i18n src/utils/constants.ts "$DEPLOY_HOST:$DEPLOY_DIR/"

echo "==> Restarting"
$SSH "$DEPLOY_HOST" "bash -s -- '$DEPLOY_DIR'" <<'REMOTE'
set -euo pipefail
cd "$1"
bun install --production --frozen-lockfile

healthy() {
   for _ in $(seq 40); do
      code="$(curl -s -o /dev/null -w '%{http_code}' -H 'X-Forwarded-Proto: https' http://127.0.0.1:3000/ || true)"
      [ "$code" = 200 ] && return 0
      sleep 1
   done
   return 1
}

rm -rf .next.old
[ -d .next ] && mv .next .next.old
mv .next.new .next
pm2 startOrRestart ecosystem.config.cjs --update-env
if healthy; then
   pm2 save
   echo "Deployed"
else
   echo "The new version is not healthy" >&2
   if [ -d .next.old ]; then
      rm -rf .next && mv .next.old .next
      pm2 restart portfolio-app
      echo "Previous build restored" >&2
   fi
   exit 1
fi
REMOTE
