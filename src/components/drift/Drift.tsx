import { useCallback, useEffect, useRef, useState } from 'react'

/* ------------------------------------------------------------------ *
 * The Drift — an infinite, full-screen, swipe-up feed of calming
 * scenes. Same trance as TikTok, opposite effect on your body.
 * The breathing scene is the hero: follow the circle, build a streak.
 * Everything is generated with code — no assets, works offline.
 * ------------------------------------------------------------------ */

type SceneKind = 'breathe' | 'aurora' | 'satisfy' | 'thought'

interface Scene {
  id: number
  kind: SceneKind
  bg: string
  thought: string
}

const CALM_BG = [
  'linear-gradient(160deg,#0f2027,#203a43,#2c5364)',
  'linear-gradient(160deg,#1a2a6c,#2a5298)',
  'linear-gradient(160deg,#141e30,#243b55)',
  'linear-gradient(160deg,#0b486b,#3b8686)',
  'linear-gradient(160deg,#42275a,#734b6d)',
  'linear-gradient(160deg,#004e92,#000428)',
  'linear-gradient(160deg,#1d4350,#a43931)',
]

const THOUGHTS = [
  'let your shoulders drop',
  'nowhere to be but here',
  'this breath is enough',
  'you can put it down for a while',
  'nothing here needs you right now',
  'slow is a place too',
  'the scroll can wait',
  'soften your jaw',
  'you’re allowed to rest',
  'let the next thing wait',
]

let sceneId = 0
const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)]

function makeScene(kind?: SceneKind): Scene {
  const kinds: SceneKind[] = ['breathe', 'breathe', 'aurora', 'satisfy', 'thought']
  return {
    id: sceneId++,
    kind: kind ?? pick(kinds),
    bg: pick(CALM_BG),
    thought: pick(THOUGHTS),
  }
}

function generateScenes(count: number, firstBreathe = false): Scene[] {
  return Array.from({ length: count }, (_, i) =>
    firstBreathe && i === 0 ? makeScene('breathe') : makeScene(),
  )
}

export default function Drift() {
  const [scenes, setScenes] = useState<Scene[]>(() => generateScenes(6, true))
  const [activeIndex, setActiveIndex] = useState(0)
  const [breaths, setBreaths] = useState(0)
  const [flash, setFlash] = useState<string | null>(null)

  const containerRef = useRef<HTMLDivElement | null>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  const onBreath = useCallback(() => setBreaths((b) => b + 1), [])

  // Milestone celebration every 5 breaths.
  useEffect(() => {
    if (breaths > 0 && breaths % 5 === 0) {
      setFlash(`🌸 ${breaths} calm breaths`)
      const t = setTimeout(() => setFlash(null), 2600)
      return () => clearTimeout(t)
    }
  }, [breaths])

  // Track which scene is on screen (so only it animates / counts).
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.6) {
            setActiveIndex(Number((e.target as HTMLElement).dataset.index))
          }
        }
      },
      { root: containerRef.current, threshold: [0.6] },
    )
    return () => observerRef.current?.disconnect()
  }, [])

  const setSectionRef = useCallback((el: HTMLElement | null, idx: number) => {
    if (el) {
      el.dataset.index = String(idx)
      observerRef.current?.observe(el)
    }
  }, [])

  // Keep the feed infinite.
  useEffect(() => {
    if (activeIndex >= scenes.length - 3) {
      setScenes((prev) => [...prev, ...generateScenes(5)])
    }
  }, [activeIndex, scenes.length])

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-black text-white">
      {/* Overlay UI */}
      <a
        href="/"
        className="fixed left-4 top-4 z-20 flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-sm backdrop-blur-md"
      >
        ← Home
      </a>

      <div className="fixed right-4 top-4 z-20 flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-md">
        <StreakRing value={breaths % 5} max={5} />
        <span className="text-sm font-semibold tabular-nums">{breaths} breaths</span>
      </div>

      {flash && (
        <div
          className="fixed left-1/2 top-16 z-20 -translate-x-1/2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur-md"
          style={{ animation: 'ds-fade-in 0.4s ease' }}
        >
          {flash}
        </div>
      )}

      {activeIndex === 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-8 z-20 text-center text-sm text-white/60">
          swipe up to drift ↑
        </div>
      )}

      {/* Scroll feed */}
      <div
        ref={containerRef}
        className="no-scrollbar h-full snap-y snap-mandatory overflow-y-scroll"
      >
        {scenes.map((scene, i) => (
          <section
            key={scene.id}
            ref={(el) => setSectionRef(el, i)}
            className="relative flex h-[100dvh] snap-start snap-always items-center justify-center overflow-hidden"
          >
            <SceneView scene={scene} active={i === activeIndex} onBreath={onBreath} />
          </section>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------- Scenes ------------------------------- */

function SceneView({
  scene,
  active,
  onBreath,
}: {
  scene: Scene
  active: boolean
  onBreath: () => void
}) {
  switch (scene.kind) {
    case 'breathe':
      return <BreatheScene bg={scene.bg} active={active} onBreath={onBreath} />
    case 'aurora':
      return <AuroraScene thought={scene.thought} />
    case 'satisfy':
      return <SatisfyScene bg={scene.bg} />
    case 'thought':
      return <ThoughtScene bg={scene.bg} thought={scene.thought} />
  }
}

type Phase = 'in' | 'hold' | 'out'
const PHASE_LABEL: Record<Phase, string> = {
  in: 'Breathe in',
  hold: 'Hold',
  out: 'Breathe out',
}
const PHASE_MS: Record<Phase, number> = { in: 4000, hold: 2000, out: 6000 }
const PHASE_SCALE: Record<Phase, number> = { in: 1, hold: 1, out: 0.5 }

function BreatheScene({
  bg,
  active,
  onBreath,
}: {
  bg: string
  active: boolean
  onBreath: () => void
}) {
  const [phase, setPhase] = useState<Phase>('in')

  useEffect(() => {
    if (!active) {
      setPhase('in')
      return
    }
    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []

    const cycle = () => {
      setPhase('in')
      timers.push(
        setTimeout(() => {
          if (cancelled) return
          setPhase('hold')
          timers.push(
            setTimeout(() => {
              if (cancelled) return
              setPhase('out')
              timers.push(
                setTimeout(() => {
                  if (cancelled) return
                  onBreath()
                  cycle()
                }, PHASE_MS.out),
              )
            }, PHASE_MS.hold),
          )
        }, PHASE_MS.in),
      )
    }
    cycle()

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [active, onBreath])

  const scale = PHASE_SCALE[phase]
  const duration = phase === 'hold' ? 0 : PHASE_MS[phase]

  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ background: bg }}>
      <div className="relative flex h-72 w-72 items-center justify-center">
        {/* Glow */}
        <div
          className="absolute h-64 w-64 rounded-full bg-white/40 blur-3xl transition-transform ease-in-out"
          style={{ transform: `scale(${scale})`, transitionDuration: `${duration}ms` }}
        />
        {/* Circle */}
        <div
          className="absolute h-64 w-64 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm transition-transform ease-in-out"
          style={{ transform: `scale(${scale})`, transitionDuration: `${duration}ms` }}
        />
        {/* Label */}
        <span className="relative text-2xl font-light tracking-wide">{PHASE_LABEL[phase]}</span>
      </div>
    </div>
  )
}

function AuroraScene({ thought }: { thought: string }) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        background:
          'linear-gradient(120deg,#00c6a7,#1e4d92,#8e2de2,#00c6a7)',
        backgroundSize: '300% 300%',
        animation: 'ds-aurora 16s ease infinite',
      }}
    >
      <span className="px-8 text-center text-2xl font-light tracking-wide text-white/90">
        {thought}
      </span>
    </div>
  )
}

function SatisfyScene({ bg }: { bg: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ background: bg }}>
      <div className="relative h-72 w-72">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg,#fff0,#ffffff88,#fff0,#ffffff88,#fff0)',
            animation: 'ds-spin 8s linear infinite',
          }}
        />
        <div
          className="absolute inset-8 rounded-full"
          style={{
            background: 'conic-gradient(from 90deg,#fff0,#7dd3fcaa,#fff0,#7dd3fcaa,#fff0)',
            animation: 'ds-spin-rev 6s linear infinite',
          }}
        />
        <div
          className="absolute inset-16 rounded-full"
          style={{
            background: 'conic-gradient(from 45deg,#fff0,#f0abfcaa,#fff0)',
            animation: 'ds-spin 10s linear infinite',
          }}
        />
        <div className="absolute inset-[7.5rem] rounded-full bg-white/80 blur-md" />
      </div>
    </div>
  )
}

function ThoughtScene({ bg, thought }: { bg: string; thought: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden" style={{ background: bg }}>
      {/* Floating soft orbs */}
      <div
        className="absolute h-40 w-40 rounded-full bg-white/10 blur-2xl"
        style={{ top: '20%', left: '15%', animation: 'ds-drift 12s ease-in-out infinite' }}
      />
      <div
        className="absolute h-52 w-52 rounded-full bg-white/10 blur-3xl"
        style={{ bottom: '15%', right: '10%', animation: 'ds-float 10s ease-in-out infinite' }}
      />
      <span className="relative z-10 max-w-xs px-8 text-center text-3xl font-light leading-snug tracking-wide">
        {thought}
      </span>
    </div>
  )
}

function StreakRing({ value, max }: { value: number; max: number }) {
  const r = 9
  const c = 2 * Math.PI * r
  const pct = value / max
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" className="-rotate-90">
      <circle cx="13" cy="13" r={r} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
      <circle
        cx="13"
        cy="13"
        r={r}
        fill="none"
        stroke="#7dd3fc"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct)}
        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
      />
    </svg>
  )
}
