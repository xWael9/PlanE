'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const partners = [
  { name: 'Amadeus', logo: 'AMADEUS' },
  { name: 'Sabre', logo: 'SABRE' },
  { name: 'OneWorld', logo: 'oneworld' },
  { name: 'Star Alliance', logo: 'STAR ALLIANCE' },
  { name: 'SkyTeam', logo: 'SKYTEAM' },
]

export default function Partners() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section ref={ref} className="py-16 bg-dark-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-dark-400 mb-8"
        >
          Trusted by leading travel partners worldwide
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.1 }}
              className="text-dark-400 hover:text-white transition-colors duration-300 cursor-pointer"
            >
              <span className="text-lg md:text-xl font-semibold tracking-wider opacity-60 hover:opacity-100 transition-opacity">
                {partner.logo}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
