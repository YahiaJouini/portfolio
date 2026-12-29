const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_IP = 5
// protects the inbox if many IPs are used
const MAX_TOTAL = 30

// in memory: the app runs as a single process
let hits: { ip: string; time: number }[] = []

export const isRateLimited = (ip: string): boolean => {
   const now = Date.now()
   hits = hits.filter((hit) => now - hit.time < WINDOW_MS)

   if (
      hits.length >= MAX_TOTAL ||
      hits.filter((hit) => hit.ip === ip).length >= MAX_PER_IP
   ) {
      return true
   }
   hits.push({ ip, time: now })
   return false
}
