import { motion } from 'framer-motion'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { BuilderPreview } from '../components/ui/BuilderPreview'
import { ButtonLink } from '../components/ui/ButtonLink'

export function HomePage() {
  return (
    <div className="overflow-hidden">
      <section className="relative px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:pt-28">
        <div className="absolute left-1/2 top-0 -z-10 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-lavender-glow blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.94fr_1.06fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-lavender-500/20 bg-white px-3 py-2 text-xs font-semibold text-lavender-600 shadow-sm">
              <Sparkles size={14} aria-hidden="true" />
              AI website builder, thoughtfully designed
            </div>
            <h1 className="max-w-2xl text-[3.25rem] font-semibold leading-[1.03] tracking-[-0.055em] text-ink sm:text-[4.25rem] lg:text-[4.75rem]">
              Your ideas deserve a beautiful website.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted">
              Turn a simple idea into a polished, responsive website with an
              intuitive AI-powered creation experience built for modern teams.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/builder" className="gap-2 px-6">
                Start Building <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/templates" variant="secondary" className="px-6">
                Explore Templates
              </ButtonLink>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
              {['No credit card', 'Responsive by default', 'Ready in minutes'].map(
                (item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span className="grid size-5 place-items-center rounded-full bg-lavender-100 text-lavender-600">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </span>
                ),
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          >
            <BuilderPreview />
          </motion.div>
        </div>
      </section>
    </div>
  )
}
