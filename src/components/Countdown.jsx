import { useEffect, useState } from "react"
import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"
import { motion, AnimatePresence } from "framer-motion"

dayjs.extend(utc)
dayjs.extend(timezone)

const LOCAL_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone

function getNextNewYear(now) {
  const year = now.year() + 1
  return dayjs.tz(`${year}-01-01 00:00:00`, LOCAL_TZ)
}

export default function Countdown() {
  const [now, setNow] = useState(dayjs().tz(LOCAL_TZ))
  const [target, setTarget] = useState(getNextNewYear(dayjs().tz(LOCAL_TZ)))
  const [phase, setPhase] = useState("count")

  useEffect(() => {
    const i = setInterval(() => {
      const current = dayjs().tz(LOCAL_TZ)
      setNow(current)

      if (current.isAfter(target)) {
        setPhase("transition")
        setTimeout(() => {
          setTarget(getNextNewYear(current))
          setPhase("count")
        }, 1200)
      }
    }, 1000)

    return () => clearInterval(i)
  }, [target])

  const diff = Math.max(target.diff(now), 0)

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[var(--pink-milk)] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-red-500"
            style={{
              width: 6 + Math.random() * 12,
              height: 6 + Math.random() * 12,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.25,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.15, 0.35, 0.15],
            }}
            transition={{
              duration: 5 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {phase === "count" && (
          <motion.div
            key="count"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 text-center text-[var(--pink-rose)]"
          >
            <div className="text-sm mb-4 text-[var(--gray-muted)]">
              menuju tahun baru
            </div>

            <div className="flex gap-6 justify-center text-4xl font-semibold">
              <div>
                <div>{days}</div>
                <div className="text-xs mt-1">hari</div>
              </div>
              <div>
                <div>{hours}</div>
                <div className="text-xs mt-1">jam</div>
              </div>
              <div>
                <div>{minutes}</div>
                <div className="text-xs mt-1">menit</div>
              </div>
              <div>
                <div>{seconds}</div>
                <div className="text-xs mt-1">detik</div>
              </div>
            </div>
          </motion.div>
        )}

        {phase === "transition" && (
          <motion.div
            key="transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 text-center text-red-500"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-3xl font-medium"
            >
              halo, tahun baru
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
