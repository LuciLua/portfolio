"use client"

import { useEffect, useRef } from "react"
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion"

import { useMenuStateColor } from "../../hooks/useMenuStateColor"
import { HomepageWrap } from "../Wrap/HomepageWrap"

const phrases = [
  "WEB EXPERIENCES",
  "DESIGN",
  "DEVELOPMENT",
  "ART DIRECTION",
  "CREATIVITY",
  "INNOVATION",
]

export function CreativeSection() {
  const targetRef = useRef<HTMLDivElement | null>(null)

  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    mass: 0.4,
  })

  // Main title animations
  const titleY = useTransform(smoothProgress, [0, 0.5], [100, -80])
  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1, 1.08])
  const titleOpacity = useTransform(
    smoothProgress,
    [0, 0.15, 0.75, 1],
    [0.4, 1, 1, 0.2],
  )

  // Background animations
  const backgroundY = useTransform(smoothProgress, [0, 1], ["0%", "-35%"])
  const backgroundX = useTransform(smoothProgress, [0, 1], ["0%", "15%"])
  const backgroundRotate = useTransform(smoothProgress, [0, 1], [0, 35])

  // Decorative elements
  const circleRotate = useTransform(smoothProgress, [0, 1], [0, 180])
  const circleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.8, 1.2, 0.9])

  // Bottom marquee
  const marqueeX = useTransform(smoothProgress, [0, 1], ["0%", "-25%"])

  // Section visibility
  const isInView = useInView(targetRef, {
    margin: "-45% 0px -45% 0px",
  })

  const { toggleMenuStateColor } = useMenuStateColor()

  useEffect(() => {
    toggleMenuStateColor(isInView)
  }, [isInView, toggleMenuStateColor])

  // Respect reduced-motion preferences
  const motionTitleY = prefersReducedMotion ? 0 : titleY
  const motionTitleScale = prefersReducedMotion ? 1 : titleScale
  const motionTitleOpacity = prefersReducedMotion ? 1 : titleOpacity

  const motionBackgroundY = prefersReducedMotion ? "0%" : backgroundY
  const motionBackgroundX = prefersReducedMotion ? "0%" : backgroundX
  const motionCircleRotate = prefersReducedMotion ? 0 : circleRotate
  const motionCircleScale = prefersReducedMotion ? 1 : circleScale
  const motionMarqueeX = prefersReducedMotion ? "0%" : marqueeX

  return (
    <HomepageWrap
      type="full"
      className="relative overflow-hidden bg-[#050505] text-white"
    >
      <section
        ref={targetRef}
        className="relative min-h-[190svh] w-full overflow-hidden"
      >
        {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={{
              y: motionBackgroundY,
              x: motionBackgroundX,
            }}
            className="absolute -top-[20%] left-[-20%] h-[80vw] w-[80vw] rounded-full bg-[radial-gradient(circle,rgba(255,196,0,0.10)_0%,transparent_65%)] blur-3xl"
          />

          <motion.div
            style={{
              y: motionBackgroundY,
            }}
            className="absolute -right-[20%] bottom-[-10%] h-[70vw] w-[70vw] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06)_0%,transparent_65%)] blur-3xl"
          />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "70px 70px",
            }}
          />

          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,#050505_100%)]" />
        </div>

        {/* Sticky composition */}
        <div className="sticky top-0 flex h-[100svh] min-h-[650px] w-full items-center justify-center overflow-hidden">
          <div className="relative flex h-full w-full max-w-[1500px] flex-col justify-center px-5 py-20 sm:px-10 lg:px-16">

            {/* Top information */}
            <div className="absolute left-5 right-5 top-8 flex items-center justify-between sm:left-10 sm:right-10 lg:left-16 lg:right-16">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0099ff]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/60 sm:text-xs">
                  Creative thinking
                </span>
              </div>

              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/40 sm:text-xs">
                LuciLua® — 2027
              </span>
            </div>

            {/* Decorative orbit */}
            <motion.div
              style={{
                rotate: motionCircleRotate,
                scale: motionCircleScale,
              }}
              className="pointer-events-none absolute right-[5%] top-[18%] hidden h-[220px] w-[220px] items-center justify-center rounded-full border border-white/10 md:flex"
            >
              <div className="absolute inset-5 rounded-full border border-dashed border-[#0099ff]/30" />

              <div className="absolute left-[-5px] top-1/2 h-2.5 w-2.5 rounded-full bg-[#0099ff] shadow-[0_0_25px_#facc15]" />

              <div className="h-3 w-3 rounded-full bg-white/80" />
            </motion.div>

            {/* Main typography */}
            <motion.div
              style={{
                y: motionTitleY,
                scale: motionTitleScale,
                opacity: motionTitleOpacity,
              }}
              className="relative z-10 flex flex-col items-start"
            >
              <div className="mb-2 flex items-center gap-3 sm:mb-0 sm:gap-5">
                <span className="h-px w-8 bg-[#0099ff] sm:w-16" />

                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-[clamp(1rem,3vw,2.5rem)] font-light tracking-[0.25em] text-white/70"
                >
                  WHEN
                </motion.span>
              </div>

              <motion.h2
                initial={prefersReducedMotion ? false : { opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative text-[clamp(3.5rem,13.5vw,12.5rem)] font-black uppercase leading-[0.78] tracking-[-0.085em]"
              >
                Creativity
                <span className="absolute -right-2 top-[-0.15em] text-[0.16em] font-medium tracking-normal text-[#0099ff] sm:-right-5">
                  01
                </span>
              </motion.h2>

              <div className="my-5 flex w-full items-center gap-3 sm:my-8 sm:gap-5">
                <span className="text-[clamp(0.7rem,1.5vw,1rem)] font-light uppercase tracking-[0.3em] text-white/40">
                  Meets
                </span>
                <div className="h-px flex-1 bg-white/15" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#0099ff] sm:text-xs">
                  Beyond imagination
                </span>
              </div>

              <motion.h2
                initial={prefersReducedMotion ? false : { opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1,
                  delay: 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="self-end text-right text-[clamp(3.5rem,13.5vw,12.5rem)] font-black uppercase leading-[0.78] tracking-[-0.085em] text-[#0099ff]"
              >
                Innovation
              </motion.h2>
            </motion.div>

            {/* Bottom information */}
            <div className="absolute bottom-[100px] left-5 right-5 flex flex-col justify-between gap-5 sm:bottom-[115px] sm:left-10 sm:right-10 sm:flex-row sm:items-end lg:left-16 lg:right-16">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="max-w-[350px] text-xs leading-relaxed text-white/50 sm:text-sm"
              >
                Transforming ideas into meaningful digital experiences through
                design, technology and creativity.
              </motion.p>

              <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 sm:text-xs">
                <span>Scroll to explore</span>
                <motion.span
                  animate={
                    prefersReducedMotion ? {} : { y: [0, 7, 0] }
                  }
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-8 w-5 items-start justify-center rounded-full border border-white/30 p-1"
                >
                  <span className="h-1.5 w-1 rounded-full bg-[#0099ff]" />
                </motion.span>
              </div>
            </div>
          </div>

          {/* Vertical side label */}
          <div className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rotate-90 text-[9px] font-semibold uppercase tracking-[0.35em] text-white/25 xl:block">
            Design with purpose — Build with passion
          </div>
        </div>

        {/* Bottom marquee */}
        <div className="absolute bottom-0 left-0 z-20 flex h-[55px] w-full items-center overflow-hidden border-y border-black/10 bg-[#0099ff] text-black sm:h-[65px]">
          <motion.div
            style={{ x: motionMarqueeX }}
            className="flex min-w-max items-center"
          >
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="flex items-center gap-8 px-4 sm:gap-12 sm:px-8"
              >
                {phrases.map((phrase) => (
                  <div
                    key={`${index}-${phrase}`}
                    className="flex items-center gap-8 sm:gap-12"
                  >
                    <span className="whitespace-nowrap text-xs font-black uppercase tracking-[0.12em] sm:text-sm">
                      {phrase}
                    </span>

                    <span className="text-lg font-light">✳</span>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </HomepageWrap>
  )
}