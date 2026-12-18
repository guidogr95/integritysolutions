'use client'

import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useInView, useMotionValue, useTransform, animate } from 'motion/react'
import { Container } from '@/components/ui/Container'
import type { StatData } from '@/lib/sanity/types'

interface StatsCounterProps {
  stats?: StatData[]
  years: number
}

const fallbackStats: Omit<StatData, '_key'>[] = [
  { number: '50,000+', label: 'Evaluaciones de talento completadas' },
  { number: '7,500+', label: 'Exámenes poligráficos realizados' },
  { number: '150+', label: 'Empresas que confían en nosotros' },
]

// Parses a stat string like "50,000+" or "7,500+" or "100%" into its numeric value + suffix
function parseStatNumber(raw: string): { value: number; suffix: string; prefix: string } {
  const cleaned = raw.replace(/,/g, '')
  const match = cleaned.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/)
  if (!match) return { value: 0, suffix: raw, prefix: '' }
  return {
    prefix: match[1] ?? '',
    value: parseFloat(match[2] ?? '0'),
    suffix: match[3] ?? '',
  }
}

// Formats a number back with commas for display
function formatNumber(n: number, originalFormatted: string): string {
  if (originalFormatted.includes(',')) {
    return Math.round(n).toLocaleString('en-US')
  }
  return Math.round(n).toString()
}

interface AnimatedStatProps {
  stat: Omit<StatData, '_key'> & { _key?: string }
  index: number
  textClass: string
  labelClass: string
  inView: boolean
}

function AnimatedStat({ stat, index, textClass, labelClass, inView }: AnimatedStatProps) {
  const raw = stat.number ?? ''
  const { value: targetValue, suffix, prefix } = parseStatNumber(raw)
  const count = useMotionValue(targetValue)
  const reduced = useReducedMotion()
  // Two long figures overlap in the existing narrow three-column grid.
  const abbreviate = targetValue >= 1000 && targetValue % 100 === 0
  const compact = useTransform(count, latest => String(Math.round(latest / 100) / 10).replace('.', ',') + 'k')
  const rounded = useTransform(count, (latest) => formatNumber(latest, raw))

  useEffect(() => {
    if (reduced || !targetValue) {
      count.set(targetValue)
      return
    }
    if (!inView) return
    count.set(0)
    const controls = animate(count, targetValue, {
      duration: 1.8,
      delay: index * 0.15,
      ease: [0.22, 1, 0.36, 1],
    })
    return () => controls.stop()
  }, [inView, targetValue, count, index, reduced])

  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      animate={inView || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1], delay: reduced ? 0 : index * 0.12 }}
      className={`py-10 sm:py-0 sm:px-10 lg:px-16 ${textClass}`}
    >
      <p className="font-heading font-extrabold text-white leading-none tracking-tight text-[3.375rem] sm:text-6xl lg:text-7xl">
        {prefix}
        <motion.span className={abbreviate ? 'sm:max-lg:hidden' : undefined}>{rounded}</motion.span>
        {abbreviate && <motion.span className="hidden sm:max-lg:inline">{compact}</motion.span>}
        {suffix && (
          <span className={suffix.includes('+') ? 'text-[#F78F1E]' : ''}>{suffix}</span>
        )}
      </p>
      <p className={`text-white/50 text-sm mt-4 leading-snug max-w-[200px] ${labelClass}`}>
        {stat.label}
      </p>
    </motion.li>
  )
}

export function StatsCounter({ stats, years }: StatsCounterProps) {
  const yearsStat = { number: `${years}+`, label: 'Años en el mercado' }
  const items = stats?.length
    ? stats.map(stat => stat.label === yearsStat.label ? { ...stat, number: yearsStat.number } : stat)
    : [...fallbackStats, yearsStat]
  const firstRow = items.slice(0, 3)
  const fourthStat = items.length > 3 ? items[3] : null

  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-10% 0px' })

  const colAlign = [
    { text: 'text-left sm:text-left',   label: '' },
    { text: 'text-left sm:text-center', label: 'sm:mx-auto' },
    { text: 'text-left sm:text-right',  label: 'sm:ml-auto' },
  ] as const

  return (
    <section
      ref={sectionRef}
      aria-label="Estadísticas"
      className="bg-[#032D51] py-20 lg:py-28 overflow-hidden"
    >
      <Container>
        <ul
          role="list"
          className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10"
        >
          {firstRow.map((stat, i) => (
            <AnimatedStat
              key={'_key' in stat ? (stat._key as string) : i}
              stat={stat}
              index={i}
              inView={inView}
              textClass={colAlign[i]?.text ?? ''}
              labelClass={colAlign[i]?.label ?? ''}
            />
          ))}
        </ul>

        {fourthStat && (
          <div className="mt-0 pt-0 sm:mt-12 sm:pt-12 sm:border-t sm:border-white/10">
            <ul role="list" className="flex justify-center">
              <AnimatedStat
                stat={fourthStat}
                index={3}
                inView={inView}
                textClass="text-left sm:text-center"
                labelClass="sm:mx-auto"
              />
            </ul>
          </div>
        )}
      </Container>
    </section>
  )
}
