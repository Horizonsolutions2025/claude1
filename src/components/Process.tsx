import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Process = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const steps = [
    {
      number: '01',
      title: 'Discover',
      description:
        'We learn about your business and identify automation opportunities',
      icon: (
        <svg
          className="w-10 h-10 text-teal"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Build',
      description: 'We design and implement your custom AI system',
      icon: (
        <svg
          className="w-10 h-10 text-teal"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Grow',
      description: 'You save time, close more deals, and scale faster',
      icon: (
        <svg
          className="w-10 h-10 text-teal"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
          />
        </svg>
      ),
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-nitti font-bold text-4xl md:text-5xl text-near-black mb-4">
            Simple, Proven Process
          </h2>
          <p className="font-adelle text-lg text-grey max-w-2xl mx-auto">
            From discovery to growth, we make it seamless
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-teal/20">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="h-full bg-teal origin-left"
            />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative"
          >
            {steps.map((step) => (
              <motion.div
                key={step.number}
                variants={itemVariants}
                className="relative"
              >
                {/* Step Number Circle */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-cream border-4 border-teal rounded-full flex items-center justify-center mx-auto md:mx-0 relative z-10">
                    {step.icon}
                  </div>
                  {/* Large number background */}
                  <div className="absolute -top-4 -left-4 md:-left-2 font-nitti font-black text-8xl md:text-9xl text-teal/5 pointer-events-none">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="text-center md:text-left">
                  <h3 className="font-adelle font-semibold text-2xl md:text-3xl text-teal mb-3">
                    {step.title}
                  </h3>
                  <p className="font-adelle text-grey leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Process
