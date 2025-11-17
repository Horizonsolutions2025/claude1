import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'

interface CounterProps {
  from: number
  to: number
  duration?: number
  suffix?: string
}

const Counter = ({ from, to, duration = 2, suffix = '' }: CounterProps) => {
  const count = useMotionValue(from)
  const rounded = useTransform(count, (latest) => Math.round(latest))
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration })
      return controls.stop
    }
  }, [isInView, count, to, duration])

  return (
    <motion.span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </motion.span>
  )
}

const Stats = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    {
      value: 10,
      suffix: '+',
      label: 'Projects Delivered',
    },
    {
      value: 100,
      suffix: '+',
      label: 'Hours Saved',
    },
    {
      value: 0,
      suffix: '',
      label: 'Made in Casablanca 🇲🇦',
      customValue: 'Made in',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section className="py-24 px-6 bg-cream" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="text-center"
            >
              {/* Stat Value */}
              <div className="font-nitti font-bold text-5xl md:text-6xl text-near-black mb-3">
                {stat.customValue ? (
                  <span>{stat.customValue}</span>
                ) : (
                  <Counter from={0} to={stat.value} suffix={stat.suffix} />
                )}
              </div>

              {/* Stat Label */}
              <p className="font-adelle text-grey text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Stats
