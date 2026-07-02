import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Type, Palette, Layers, Sparkles, Search, BarChart3,
  Upload, Check, Star, Menu, Moon, Sun, ArrowRight,
  Play, Zap, ChevronRight, Twitter, Github, Linkedin,
  Instagram, Shield, Users, Globe,
} from 'lucide-react'

/* ─────────────────────────────────────────────
   Scroll-reveal hook
───────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const run = () => {
      document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 80)
          el.classList.add('visible')
      })
    }
    run()
    window.addEventListener('scroll', run, { passive: true })
    return () => window.removeEventListener('scroll', run)
  }, [])
}

/* ─────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────── */
function Navbar({ dark, toggleDark }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = ['Features', 'How It Works', 'Pricing', 'About']
  const go = id => {
    setOpen(false)
    document.getElementById(id.toLowerCase().replace(/\s+/g, '-'))
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{ backgroundColor: scrolled ? '#0e7490' : 'rgba(14,116,144,0.92)', backdropFilter: 'blur(12px)', borderBottom: scrolled ? '1px solid rgba(255,255,255,0.12)' : 'none', boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.25)' : 'none' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg,#7C3AED,#6d28d9)' }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 5.5h4l2.5 7 2.5-7h4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="9" cy="13" r="1.5" fill="white"/>
            </svg>
          </div>
          <span className="font-bold text-sm text-white leading-tight">Design Resource<br/>Finder</span>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <button key={l} onClick={() => go(l)} className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all">{l}</button>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <button onClick={toggleDark} className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all">{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <button onClick={() => navigate('/dashboard')} className="px-4 py-2 text-sm font-semibold text-white/80 hover:text-white transition-colors">Login</button>
          <button onClick={() => navigate('/upload')} className="flex items-center gap-1.5 px-5 py-2 text-sm font-bold rounded-xl transition-all hover:scale-105" style={{ background: 'white', color: '#155e75' }}>
            <Upload size={14}/> Get Started
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button onClick={toggleDark} className="p-2 text-white/60 hover:text-white">{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <button onClick={() => setOpen(!open)} className="p-2 text-white" aria-label="Menu">
            {open
              ? <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 4l12 12M16 4L4 16" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
              : <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 5h14M3 10h14M3 15h14" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
            }
          </button>
        </div>
      </div>

      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-80' : 'max-h-0'}`}
        style={{ backgroundColor: '#0e7490', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="px-5 py-4 space-y-1">
          {links.map(l => (
            <button key={l} onClick={() => go(l)} className="w-full text-left px-4 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all">{l}</button>
          ))}
          <div className="flex gap-2 pt-3 mt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
            <button onClick={() => navigate('/dashboard')} className="flex-1 py-2.5 text-sm font-semibold text-white border border-white/20 rounded-xl hover:bg-white/10 transition-colors">Login</button>
            <button onClick={() => navigate('/upload')} className="flex-1 py-2.5 text-sm font-bold rounded-xl" style={{ background: 'white', color: '#155e75' }}>Get Started</button>
          </div>
        </div>
      </div>
    </nav>
  )
}

/* ─────────────────────────────────────────────
   HERO — dark image background, centered layout
───────────────────────────────────────────── */
function Hero() {
  const navigate = useNavigate()
  const tags = ['Fonts', 'Colors', 'Icons', 'Vectors', 'Backgrounds', 'Layouts']
  const [tag, setTag] = useState(0)
  useEffect(() => { const t = setInterval(() => setTag(i => (i + 1) % tags.length), 1800); return () => clearInterval(t) }, [])

  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-0" style={{
      backgroundImage: 'url(https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920&auto=format&fit=crop)',
      backgroundSize: 'cover', backgroundPosition: 'center top',
    }}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(170deg,rgba(9,9,20,0.82) 0%,rgba(15,15,35,0.75) 50%,rgba(9,9,20,0.92) 100%)' }}/>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 55% at 55% 0%,rgba(124,58,237,0.38) 0%,transparent 70%)' }}/>
      <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)', backgroundSize: '52px 52px' }}/>

      <div className="relative max-w-6xl mx-auto px-5 lg:px-8 pt-10 pb-0 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full text-xs font-bold text-white" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
          <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot"/>
          AI-Powered · Real-time Design Analysis
          <ChevronRight size={12}/>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.06] tracking-tight mb-6">
          Upload any design.<br/>
          <span className="relative inline-block mt-1">
            <span style={{ background: 'linear-gradient(135deg,#a78bfa,#7C3AED,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Discover everything
            </span>
            <svg className="absolute -bottom-1 left-0 w-full" height="5" viewBox="0 0 400 5" preserveAspectRatio="none">
              <path d="M0 4 Q100 0 200 3.5 Q300 7 400 2.5" stroke="#9f67ff" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6"/>
            </svg>
          </span>{' '}behind it.
        </h1>

        {/* Subtext */}
        <p className="text-lg lg:text-xl max-w-2xl mx-auto mb-4 leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
          Instantly extract{' '}
          <span key={tag} className="font-bold" style={{ color: '#c4b5fd', animation: 'fadeIn 0.4s ease-out' }}>{tags[tag]}</span>
          {' '}· fonts · colors · icons and more from any design using AI.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <button onClick={() => navigate('/upload')}
            className="group flex items-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-base text-white transition-all hover:scale-105 active:scale-95"
            style={{ background: 'linear-gradient(135deg,#7C3AED,#6d28d9)', boxShadow: '0 8px 32px rgba(124,58,237,0.45)' }}>
            <Upload size={18}/> Analyze a Design Free
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
          </button>
          <button className="flex items-center gap-2.5 px-7 py-4 rounded-2xl font-bold text-base text-white transition-all hover:scale-105"
            style={{ background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)' }}>
            <span className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg,#7C3AED,#6d28d9)' }}>
              <Play size={11} fill="white" className="text-white ml-0.5"/>
            </span>
            Watch Demo
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mb-14">
          {[['10,000+','Designs Analyzed'],['95%','Detection Accuracy'],['5,000+','Resources Found'],['< 5s','Analysis Time']].map(([v, l], i) => (
            <div key={l} className="flex items-center gap-4">
              {i > 0 && <div className="w-px h-8 hidden sm:block" style={{ background: 'rgba(255,255,255,0.15)' }}/>}
              <div className="text-center">
                <p className="text-2xl font-black text-white leading-none">{v}</p>
                <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>{l}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard screenshot */}
        <div className="relative mx-auto max-w-5xl">
          <div className="absolute -inset-8 rounded-3xl blur-3xl -z-10" style={{ background: 'radial-gradient(ellipse at center,rgba(124,58,237,0.25) 0%,transparent 70%)' }}/>
          <div className="rounded-t-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 40px 100px rgba(0,0,0,0.6),0 0 0 1px rgba(124,58,237,0.2)' }}>
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-4 py-3" style={{ background: '#1e1e2e', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span className="w-3 h-3 rounded-full bg-red-500/80"/><span className="w-3 h-3 rounded-full bg-yellow-500/80"/><span className="w-3 h-3 rounded-full bg-green-500/80"/>
              <div className="flex-1 mx-4 max-w-sm rounded-lg px-3 py-1 flex items-center gap-2" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: 'rgba(255,255,255,0.2)' }}/>
                <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.4)' }}>design-resource-finder.app/dashboard</span>
              </div>
            </div>
            {/* App interior */}
            <div className="flex" style={{ height: 320, background: '#f1f5f9' }}>
              {/* Sidebar */}
              <div className="w-44 flex-shrink-0 flex flex-col p-3 gap-1 hidden sm:flex" style={{ background: '#e0f2fe', borderRight: '1px solid #bae6fd' }}>
                <div className="flex items-center gap-2 px-2 py-3 mb-1">
                  <div className="w-6 h-6 rounded-md flex-shrink-0" style={{ background: 'linear-gradient(135deg,#7C3AED,#6d28d9)' }}/>
                  <div className="h-3 flex-1 rounded-full" style={{ background: '#c4b5fd' }}/>
                </div>
                {['Dashboard','Upload Design','History','Projects','Favorites','Resources'].map((item, i) => (
                  <div key={item} className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: i === 0 ? 'white' : 'transparent', boxShadow: i === 0 ? '0 1px 4px rgba(0,0,0,0.06)' : 'none' }}>
                    <div className="w-3 h-3 rounded flex-shrink-0" style={{ background: i === 0 ? '#7C3AED' : '#93c5fd' }}/>
                    <div className="h-2 rounded-full flex-1" style={{ background: i === 0 ? '#ddd6fe' : '#bfdbfe' }}/>
                  </div>
                ))}
              </div>
              {/* Content */}
              <div className="flex-1 p-4 overflow-hidden flex flex-col gap-3">
                <div className="grid grid-cols-4 gap-2">
                  {[{v:'4',l:'Fonts',c:'#f5f3ff',t:'#7C3AED'},{v:'6',l:'Colors',c:'#fdf2f8',t:'#db2777'},{v:'12',l:'Resources',c:'#eff6ff',t:'#3b82f6'},{v:'92%',l:'Match',c:'#fffbeb',t:'#d97706'}].map(s => (
                    <div key={s.l} className="rounded-xl p-2.5" style={{ background: s.c, border: '1px solid white', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
                      <p className="text-xs" style={{ color: '#94a3b8' }}>{s.l}</p>
                      <p className="text-lg font-black" style={{ color: s.t }}>{s.v}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2 flex-1">
                  {/* Fonts */}
                  <div className="rounded-xl p-3 flex flex-col gap-2" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
                    <div className="h-2 w-20 rounded-full" style={{ background: '#e2e8f0' }}/>
                    {['Bebas Neue','Montserrat','Oswald'].map(f => (
                      <div key={f} className="flex items-center gap-2 p-1.5 rounded-lg" style={{ background: '#f8fafc' }}>
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold" style={{ background: '#e2e8f0', color: '#64748b' }}>Aa</div>
                        <div className="flex-1 space-y-1"><div className="h-1.5 rounded-full w-3/4" style={{ background: '#e2e8f0' }}/><div className="h-1.5 rounded-full w-1/2" style={{ background: '#ddd6fe' }}/></div>
                      </div>
                    ))}
                  </div>
                  {/* Resources */}
                  <div className="rounded-xl p-3" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
                    <div className="h-2 w-24 rounded-full mb-3" style={{ background: '#e2e8f0' }}/>
                    <div className="grid grid-cols-3 gap-1.5">
                      {['#f5f3ff','#fdf2f8','#eff6ff','#f0fdf4','#fff7ed','#f8fafc'].map(c => (
                        <div key={c} className="aspect-square rounded-xl" style={{ background: c }}/>
                      ))}
                    </div>
                  </div>
                  {/* Colors */}
                  <div className="rounded-xl p-3 flex flex-col gap-2" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
                    <div className="h-2 w-16 rounded-full" style={{ background: '#e2e8f0' }}/>
                    <div className="flex gap-1.5 flex-wrap">
                      {['#0d0d0d','#7C3AED','#9f67ff','#e8dfff','#b89eff','#f5f5f5'].map(c => (
                        <div key={c} className="w-6 h-6 rounded-lg" style={{ background: c, border: '2px solid white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}/>
                      ))}
                    </div>
                    {['#7C3AED','#0d0d0d','#e8dfff'].map(c => (
                      <div key={c} className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: c }}/>
                        <div className="h-1.5 flex-1 rounded-full" style={{ background: '#f1f5f9' }}/>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating chips */}
          <div className="float-a absolute -left-6 top-16 bg-white rounded-2xl px-4 py-3 z-20 hidden lg:flex items-center gap-2.5" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.15)', border: '1px solid rgba(124,58,237,0.12)' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#f5f3ff' }}><Type size={16} className="text-purple-600"/></div>
            <div><p className="text-xs font-bold text-slate-800">Fonts Detected</p><p className="text-xs font-semibold text-purple-600">4 fonts · 98% match</p></div>
          </div>
          <div className="float-b absolute -right-6 top-16 bg-white rounded-2xl px-4 py-3 z-20 hidden lg:flex items-center gap-2.5" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.15)', border: '1px solid rgba(16,185,129,0.15)' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#ecfdf5' }}><span className="text-sm font-black text-emerald-600">92%</span></div>
            <div><p className="text-xs font-bold text-slate-800">Match Score</p><p className="text-xs font-semibold text-emerald-600">High Confidence</p></div>
          </div>
          <div className="float-c absolute -right-4 bottom-10 bg-white rounded-2xl px-4 py-3 z-20 hidden lg:block" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.15)', border: '1px solid rgba(219,39,119,0.1)' }}>
            <p className="text-xs font-bold text-slate-800 mb-2">Color Palette</p>
            <div className="flex gap-1.5">
              {['#7C3AED','#0d0d0d','#e8dfff','#5c1ed9','#b89eff'].map(c => (
                <div key={c} className="w-5 h-5 rounded-full" style={{ background: c, border: '2px solid white', boxShadow: '0 1px 3px rgba(0,0,0,0.15)' }}/>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Fade into next section */}
      <div className="h-24 w-full" style={{ background: 'linear-gradient(to bottom, transparent, #0f172a)' }}/>
    </section>
  )
}

/* ─────────────────────────────────────────────
   LOGO STRIP — dark bg continuing from hero
───────────────────────────────────────────── */
function LogoStrip() {
  const brands = ['Freepik','Dribbble','Behance','Pinterest','Flaticon','Vecteezy','Shutterstock','Unsplash']
  return (
    <div className="py-10 overflow-hidden" style={{ background: '#0f172a', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <p className="text-center text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: 'rgba(255,255,255,0.3)' }}>Sources we match resources from</p>
      <div className="flex gap-10 flex-wrap justify-center">
        {brands.map(b => (
          <span key={b} className="text-sm font-bold" style={{ color: 'rgba(255,255,255,0.2)', letterSpacing: '0.05em' }}>{b}</span>
        ))}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   FEATURES — alternating dark/light
───────────────────────────────────────────── */
const features = [
  { icon: Type,      bg: '#f5f3ff', ic: '#7C3AED', title: 'Font Detection',          desc: 'Identify every font in your design instantly. Our AI handles custom, obscure, and system fonts with near-perfect accuracy.' },
  { icon: Palette,   bg: '#fdf2f8', ic: '#db2777', title: 'Color Extraction',         desc: 'Pull full palettes with hex codes, usage frequency, and named colors from any artwork you upload.' },
  { icon: Search,    bg: '#eff6ff', ic: '#3b82f6', title: 'Resource Finder',          desc: 'Match icons, vectors, and illustrations to their original sources on Freepik, Flaticon, Vecteezy, and more.' },
  { icon: Sparkles,  bg: '#f0fdf4', ic: '#10b981', title: 'AI Background Generator', desc: 'Can\'t find the original? AI recreates similar backgrounds tailored to your design\'s style and mood.' },
  { icon: Layers,    bg: '#fff7ed', ic: '#f97316', title: 'Similar Design Search',    desc: 'Discover designs similar to yours across Dribbble, Behance, Pinterest, and the broader creative web.' },
  { icon: BarChart3, bg: '#fefce8', ic: '#ca8a04', title: 'Design Analysis',          desc: 'Get a deep breakdown — layout type, mood, audience, and typography hierarchy — from a single upload.' },
]

function Features() {
  return (
    <section id="features" style={{ background: '#0f172a' }} className="py-28">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5" style={{ background: 'rgba(124,58,237,0.15)', color: '#c4b5fd', border: '1px solid rgba(124,58,237,0.25)' }}>✦ Capabilities</span>
          <h2 className="text-3xl lg:text-5xl font-black text-white mb-4">Everything you need to<br/><span style={{ color: '#c4b5fd' }}>reverse-engineer</span> any design</h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.5)' }}>Six powerful AI tools. One clean dashboard.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div key={f.title} className={`reveal reveal-delay-${i + 1} group p-6 rounded-2xl transition-all duration-300 cursor-default`}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'translateY(0)' }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5" style={{ background: f.bg }}>
                <f.icon size={22} style={{ color: f.ic }}/>
              </div>
              <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   HOW IT WORKS — light section break
───────────────────────────────────────────── */
const steps = [
  { n: '01', icon: Upload,    title: 'Upload Your Design',     desc: 'Drag and drop or browse to upload any JPG, PNG, WEBP, or PDF file up to 25MB. No account needed to try.' },
  { n: '02', icon: Sparkles,  title: 'AI Analyzes Resources',  desc: 'Our models scan every pixel — fonts, colors, icons, vectors, backgrounds, layout structure — in under 5 seconds.' },
  { n: '03', icon: ArrowRight,title: 'Discover & Download',    desc: 'Browse your full analysis report, export palettes, download matched assets, and recreate anything with confidence.' },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28" style={{ background: '#f8fafc' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5" style={{ background: '#f5f3ff', color: '#7C3AED', border: '1px solid #ddd6fe' }}>✦ Process</span>
          <h2 className="text-3xl lg:text-5xl font-black text-slate-900 mb-4">Three steps.<br/><span style={{ color: '#7C3AED' }}>Infinite insights.</span></h2>
          <p className="text-lg text-slate-500 max-w-lg mx-auto">From upload to full analysis report in under 5 seconds.</p>
        </div>
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Connector */}
          <div className="hidden lg:block absolute top-14 h-0.5 z-0" style={{ left: 'calc(33% + 32px)', right: 'calc(33% + 32px)', background: 'linear-gradient(90deg,#c4b5fd,#7C3AED,#c4b5fd)' }}/>
          {steps.map((s, i) => (
            <div key={s.n} className={`reveal reveal-delay-${i + 1} relative z-10 flex flex-col items-center text-center`}>
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7C3AED,#6d28d9)', boxShadow: '0 8px 24px rgba(124,58,237,0.3)' }}>
                  <s.icon size={26} className="text-white"/>
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full text-xs font-black flex items-center justify-center" style={{ color: '#7C3AED', border: '2px solid #ddd6fe', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>{i + 1}</span>
              </div>
              <div className="w-full p-6 rounded-2xl transition-all hover:shadow-lg" style={{ background: 'white', border: '1.5px solid #e2e8f0' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#c4b5fd'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(124,58,237,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none' }}>
                <span className="text-xs font-black tracking-widest mb-2 block" style={{ color: '#c4b5fd' }}>{s.n}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   UPLOAD ZONE — dark section
───────────────────────────────────────────── */
function UploadZone() {
  const [drag, setDrag] = useState(false)
  const navigate = useNavigate()
  return (
    <section style={{ background: '#0f172a' }} className="py-24">
      <div className="max-w-3xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-10 reveal">
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-3">Try it right now</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>Drop any design file — no account needed</p>
        </div>
        <div onClick={() => navigate('/upload')}
          onDragOver={e => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); navigate('/upload') }}
          className="reveal cursor-pointer rounded-3xl border-2 border-dashed flex flex-col items-center justify-center py-16 px-8 gap-5 transition-all duration-300"
          style={{
            borderColor: drag ? '#7C3AED' : 'rgba(124,58,237,0.4)',
            background: drag ? 'rgba(124,58,237,0.12)' : 'rgba(255,255,255,0.03)',
            transform: drag ? 'scale(1.01)' : 'scale(1)',
            boxShadow: drag ? '0 0 60px rgba(124,58,237,0.2)' : '0 0 0 transparent',
          }}>
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center transition-all"
            style={{ background: drag ? 'rgba(124,58,237,0.3)' : 'rgba(124,58,237,0.15)' }}>
            <Upload size={36} style={{ color: drag ? '#c4b5fd' : '#a78bfa' }}/>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-white">{drag ? 'Drop it here!' : 'Drop your design here'}</p>
            <p className="mt-1" style={{ color: 'rgba(255,255,255,0.45)' }}>or <span style={{ color: '#a78bfa', textDecoration: 'underline', textUnderlineOffset: '3px' }}>browse files</span></p>
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            {['JPG', 'PNG', 'WEBP', 'PDF'].map(f => (
              <span key={f} className="px-3 py-1.5 text-xs font-semibold rounded-full" style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>{f}</span>
            ))}
          </div>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Max 25MB · No account required</p>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   PRICING — light
───────────────────────────────────────────── */
const plans = [
  { name: 'Starter', price: 'Free',  period: 'forever',  featured: false, desc: 'Perfect for trying it out.',
    features: ['5 scans per day','Font & color detection','Basic resource matching','Export as PNG'], cta: 'Get Started Free' },
  { name: 'Pro',     price: '$19',   period: '/month',   featured: true,  desc: 'For designers who need power.',
    features: ['Unlimited scans','AI background generator','Export (JSON, CSV)','Web source matching','Priority support','API access'], cta: 'Start Pro Free' },
  { name: 'Enterprise', price: 'Custom', period: '', featured: false, desc: 'For teams and agencies.',
    features: ['Unlimited seats','Full API access','Custom AI models','White-label dashboard','SLA support','SSO & audit logs'], cta: 'Contact Sales' },
]

function Pricing() {
  return (
    <section id="pricing" className="py-28" style={{ background: '#f8fafc' }}>
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5" style={{ background: '#f5f3ff', color: '#7C3AED', border: '1px solid #ddd6fe' }}>✦ Pricing</span>
          <h2 className="text-3xl lg:text-5xl font-black text-slate-900 mb-4">Simple pricing.<br/><span style={{ color: '#7C3AED' }}>No surprises.</span></h2>
          <p className="text-lg text-slate-500 max-w-md mx-auto">Start free. Upgrade when you need more.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {plans.map((p, i) => (
            <div key={p.name} className={`reveal reveal-delay-${i + 1} p-8 rounded-3xl transition-all duration-300`}
              style={p.featured
                ? { background: 'linear-gradient(145deg,#7C3AED,#6d28d9)', border: 'none', boxShadow: '0 16px 60px rgba(124,58,237,0.4)', transform: 'scale(1.05)' }
                : { background: 'white', border: '1.5px solid #e2e8f0', boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
              {p.featured && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full mb-4" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
                  <Zap size={11}/> Most Popular
                </div>
              )}
              <h3 className={`text-lg font-bold mb-1 ${p.featured ? 'text-white' : 'text-slate-900'}`}>{p.name}</h3>
              <p className={`text-sm mb-6 ${p.featured ? 'text-white/65' : 'text-slate-500'}`}>{p.desc}</p>
              <div className="flex items-end gap-1 mb-7">
                <span className={`text-4xl font-black ${p.featured ? 'text-white' : 'text-slate-900'}`}>{p.price}</span>
                {p.period && <span className={`text-sm mb-1.5 ${p.featured ? 'text-white/65' : 'text-slate-500'}`}>{p.period}</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map(f => (
                  <li key={f} className={`flex items-start gap-2.5 text-sm ${p.featured ? 'text-white/85' : 'text-slate-600'}`}>
                    <Check size={15} className={`flex-shrink-0 mt-0.5 ${p.featured ? 'text-white' : 'text-emerald-500'}`}/>{f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3.5 rounded-2xl font-bold text-sm transition-all hover:opacity-90 active:scale-95"
                style={p.featured
                  ? { background: 'white', color: '#7C3AED' }
                  : { background: 'transparent', color: '#7C3AED', border: '2px solid #ddd6fe' }}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-slate-400 mt-8">All plans include a 14-day free trial · No credit card required</p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   TESTIMONIALS — dark
───────────────────────────────────────────── */
const testimonials = [
  { name:'Sarah Chen',   role:'UI/UX Designer · Freelance',   av:'SC', bg:'from-pink-400 to-purple-500',    stars:5, review:'This completely changed my workflow. Font hunting from screenshots used to take hours. Now it\'s 10 seconds. The color extraction is scary accurate.' },
  { name:'Marcus R.',    role:'Creative Director · Studio99',  av:'MR', bg:'from-blue-400 to-indigo-500',    stars:5, review:'We use it on every client project. The AI background generator saved a pitch where we couldn\'t find the original asset. Absolute lifesaver.' },
  { name:'Aisha Patel',  role:'Brand Designer · Remote',      av:'AP', bg:'from-emerald-400 to-teal-500',   stars:5, review:'It found the exact Freepik illustration from a competitor\'s ad. The match score system is genuinely trustworthy — I use it daily.' },
  { name:'James Okafor', role:'Marketing Designer · TechCorp',av:'JO', bg:'from-amber-400 to-orange-500',   stars:4, review:'The design analysis breakdown — mood, audience, layout type — gives me language to explain creative choices to non-designers. Love it.' },
  { name:'Lena Fischer', role:'Motion Designer · Berlin',     av:'LF', bg:'from-violet-400 to-purple-600',  stars:5, review:'Font detection is genuinely impressive. Found Bebas Neue, Montserrat Bold, and a custom variation all from a single screenshot.' },
  { name:'Tom Nguyen',   role:'Product Designer · StartupXYZ',av:'TN', bg:'from-rose-400 to-pink-500',      stars:5, review:'The Pro plan is worth every cent. Unlimited scans, clean export, and the web sources panel saves hours on competitive research.' },
]

function Testimonials() {
  return (
    <section style={{ background: '#0f172a' }} className="py-28">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-14 reveal">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-5" style={{ background: 'rgba(124,58,237,0.15)', color: '#c4b5fd', border: '1px solid rgba(124,58,237,0.25)' }}>✦ Loved by designers</span>
          <h2 className="text-3xl lg:text-5xl font-black text-white mb-4">Real designers.<br/><span style={{ color: '#c4b5fd' }}>Real results.</span></h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div key={t.name} className={`reveal reveal-delay-${(i % 6) + 1} p-6 rounded-2xl transition-all duration-250`}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(124,58,237,0.25)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'translateY(0)' }}>
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.stars)].map((_,s) => <Star key={s} size={13} className="text-amber-400 fill-amber-400"/>)}
                {[...Array(5-t.stars)].map((_,s) => <Star key={s} size={13} style={{color:'rgba(255,255,255,0.15)'}} fill="rgba(255,255,255,0.15)"/>)}
              </div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.65)' }}>"{t.review}"</p>
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.bg} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>{t.av}</div>
                <div><p className="text-sm font-bold text-white">{t.name}</p><p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{t.role}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   CTA BANNER
───────────────────────────────────────────── */
function CTABanner() {
  const navigate = useNavigate()
  return (
    <section className="py-8 px-5 lg:px-8" style={{ background: '#0f172a' }}>
      <div className="max-w-4xl mx-auto reveal">
        <div className="relative rounded-3xl overflow-hidden p-14 lg:p-20 text-center"
          style={{ background: 'linear-gradient(135deg,#1e1b4b 0%,#312e81 40%,#4c1d95 100%)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 0%,rgba(124,58,237,0.4) 0%,transparent 70%)' }}/>
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full" style={{ background: 'rgba(255,255,255,0.03)', filter: 'blur(40px)', transform: 'translate(30%,-30%)' }}/>
          <div className="relative">
            <h2 className="text-3xl lg:text-5xl font-black text-white mb-4 leading-tight">Start analyzing your designs today</h2>
            <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.65)' }}>Join 10,000+ designers who use AI to instantly discover the resources behind any design.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button onClick={() => navigate('/upload')}
                className="flex items-center gap-2 px-7 py-4 font-bold text-sm rounded-2xl transition-all hover:scale-105"
                style={{ background: 'white', color: '#7C3AED', boxShadow: '0 8px 32px rgba(255,255,255,0.15)' }}>
                <Upload size={16}/> Analyze Your First Design
              </button>
              <button className="px-7 py-4 font-semibold text-sm rounded-2xl transition-all hover:scale-105"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}>
                View Pricing
              </button>
            </div>
            <p className="mt-6 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>No credit card required · Free plan available · Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
const footerCols = {
  Product:   ['Dashboard','Upload Design','History','AI Background','Resources','API'],
  Resources: ['Documentation','Changelog','Status','Roadmap','Open Source'],
  Company:   ['About Us','Blog','Careers','Press Kit','Privacy Policy'],
  Support:   ['Help Center','Contact Us','Community','Bug Reports','Feature Requests'],
}
const socials = [
  { icon: Twitter,   label: 'Twitter' },
  { icon: Github,    label: 'GitHub' },
  { icon: Linkedin,  label: 'LinkedIn' },
  { icon: Instagram, label: 'Instagram' },
]

function Footer() {
  return (
    <footer style={{ background: '#080c14', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-14">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7C3AED,#6d28d9)' }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 5.5h4l2.5 7 2.5-7h4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9" cy="13" r="1.5" fill="white"/></svg>
              </div>
              <span className="font-bold text-sm text-white leading-tight">Design Resource<br/>Finder</span>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.35)' }}>AI-powered design analysis. Discover fonts, colors, and resources behind any design instantly.</p>
            <div className="flex gap-2.5">
              {socials.map(s => (
                <a key={s.label} href="#" aria-label={s.label} className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#7C3AED'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}>
                  <s.icon size={14} style={{ color: 'rgba(255,255,255,0.45)' }}/>
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerCols).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>{section}</h4>
              <ul className="space-y-2.5">
                {links.map(l => (
                  <li key={l}><a href="#" className="text-sm transition-colors" style={{ color: 'rgba(255,255,255,0.4)' }} onMouseEnter={e => e.currentTarget.style.color = '#c4b5fd'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.25)' }}>© 2026 Design Resource Finder. All rights reserved.</p>
          <div className="flex gap-5">
            {['Terms of Service','Privacy Policy','Cookie Policy'].map(l => (
              <a key={l} href="#" className="text-xs transition-colors" style={{ color: 'rgba(255,255,255,0.25)' }} onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────────
   ROOT EXPORT
───────────────────────────────────────────── */
export default function Homepage() {
  const [dark, setDark] = useState(false)
  const toggleDark = () => { setDark(d => !d); document.body.classList.toggle('dark') }
  useReveal()

  return (
    <div className="min-h-screen font-sans" style={{ background: '#0f172a' }}>
      <Navbar dark={dark} toggleDark={toggleDark}/>
      <Hero/>
      <LogoStrip/>
      <Features/>
      <HowItWorks/>
      <UploadZone/>
      <Pricing/>
      <Testimonials/>
      <CTABanner/>
      <Footer/>
    </div>
  )
}
