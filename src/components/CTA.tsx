import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const CTA = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="py-24 px-6 bg-cream" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center border-2 border-teal/20 rounded-3xl p-12 md:p-16 bg-cream hover:border-teal transition-colors duration-500"
      >
        {/* Headline */}
        <h2 className="font-nitti font-bold text-4xl md:text-5xl text-near-black mb-6">
          Ready to automate your growth?
        </h2>

        {/* Subtext */}
        <p className="font-adelle text-xl text-grey mb-10 max-w-2xl mx-auto leading-relaxed">
          Book a free strategy call and see how AI can transform your business
        </p>

        {/* CTA Button */}
        <motion.a
          href="mailto:hello@managrowth.com?subject=Strategy Call Request"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="inline-block bg-teal text-cream px-12 py-5 rounded-xl font-adelle font-semibold text-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
        >
          Book Your Call
        </motion.a>

        {/* Additional info */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-adelle text-sm text-grey mt-8"
        >
          Free consultation • No obligation • 30 minutes
        </motion.p>
      </motion.div>
    </section>
  )
}

export default CTA
