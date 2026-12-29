// No secrets here: Next.js loads them from .env in this folder.
module.exports = {
   apps: [
      {
         name: "portfolio-app",
         cwd: __dirname,

         // run Next with Node directly, not through a shell or .bin wrapper
         script: "node_modules/next/dist/bin/next",
         interpreter: "node",
         // Keep "-H localhost" + ipv4first: it listens on 127.0.0.1 only.
         // "-H 127.0.0.1" makes / and other default-language pages return 500
         // (Next middleware rewrites 127.0.0.1 to localhost and proxies to itself).
         args: "start -H localhost -p 3000",
         node_args: "--dns-result-order=ipv4first --max-old-space-size=512",

         // 1 vCPU, SQLite, and in-memory caches that are cleared per process
         exec_mode: "fork",
         instances: 1,

         env: {
            NODE_ENV: "production",
            NEXT_TELEMETRY_DISABLED: "1",
         },

         max_memory_restart: "700M",
         autorestart: true,
         exp_backoff_restart_delay: 200,
         kill_timeout: 10000,
         watch: false,

         // rotated by /etc/logrotate.d/portfolio
         out_file: `${__dirname}/logs/out.log`,
         error_file: `${__dirname}/logs/error.log`,
         merge_logs: true, // plain file names, no "-0" suffix
         log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      },
   ],
}
