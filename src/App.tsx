import * as React from 'react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Activity, ArrowDown, ArrowDownLeft, ArrowUp, BriefcaseBusiness, Building2, Cable, Check, Code2, Copy, Database, ExternalLink, Github, Globe2, GraduationCap, HeartPulse, Instagram, Layers3, Lightbulb, Mail, Menu, Monitor, Moon, Network, Rocket, Search, Send, Server, Smartphone, Sparkles, Sun, Terminal, Truck, X, Youtube, type LucideIcon } from 'lucide-react'
import en from './i18n/en.json'
import { profile } from './data/profile'
import { skills } from './data/skills'
import { timeline } from './data/timeline'
import { services, type Service } from './data/services'
import { translations, type Lang, type T } from './lib/i18n'
import { assetUrl, cvUrl, emailHref, whatsappHref } from './lib/assets'
import CaseStudiesSection from './components/CaseStudiesSection'
import TestimonialsSection from './components/TestimonialsSection'
import NotesSection from './components/NotesSection'
import CommandPalette from './components/CommandPalette'
const ChatWidget = lazy(() => import('./components/ChatWidget'))
const ProjectsSection = lazy(() => import('./components/ProjectsSection'))
const CompetitionsSection = lazy(() => import('./components/CompetitionsSection'))
const CertificatesSection = lazy(() => import('./components/CertificatesSection'))
const QuoteSection = lazy(() => import('./components/QuoteSection'))
const GithubActivitySection = lazy(() => import('./components/github/LazyGithubActivitySection'))






const gmailComposeUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=srx.mbrs2004@gmail.com&su=Portfolio%20contact&body=Hi%20Mohammed%2C'

const icons: Record<string, LucideIcon> = { server: Server, code: Code2, database: Database, activity: Activity, layers: Layers3, graduation: GraduationCap, lightbulb: Lightbulb, terminal: Terminal, gamepad: Sparkles, briefcase: BriefcaseBusiness, building: Building2, rocket: Rocket, smartphone: Smartphone, heart: HeartPulse, truck: Truck, sparkles: Sparkles, target: ArrowDownLeft, globe: Globe2, mobile: Smartphone, architecture: Network, desktop: Monitor, api: Cable }

function readStored<T>(key: string, fallback: T): T { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) as T : fallback } catch { return fallback } }

function AvailabilityChips({t}:{t:typeof en}){return <div className="availability-chips">{t.availability.chips.map(chip=><span className="availability-chip" key={chip}>{chip}</span>)}</div>}

function AvailabilityStatus({t,compact=false}:{t:typeof en;compact?:boolean}){return <div className={`availability-status${compact?' compact':''}`}><span className="status-open" dir="ltr"><i className="pulse-dot"/>STATUS: OPEN</span><AvailabilityChips t={t}/></div>}

function SectionFallback({t}:{t:T}){return <div className="section-fallback" aria-hidden="true"><span>{t.common.loadingSection}</span></div>}

function StatsRow({t}:{t:typeof en}){return <div className="stats-row section-wrap" dir="ltr">{profile.stats.map((stat,index)=><div className="stat-cell" key={stat.key}><span className="stat-index">0{index+1} //</span><strong>{stat.value}</strong><span className="stat-caption">{t.stats[stat.key as keyof typeof t.stats]}</span></div>)}</div>}

function FocusTicker({items,lang}:{items:string[];lang:Lang}){const loop=[...items,...items];return <div className="focus-ticker" aria-label={items.join(' • ')}><div className="ticker-track" dir="ltr">{loop.map((item,index)=><span key={`${item}-${index}`} dir={lang==='ar'?'rtl':'ltr'}>{item}<b dir="ltr">•</b></span>)}</div></div>}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) { return <div className="section-heading"><span className="eyebrow" dir="ltr">{eyebrow}</span><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div> }

function ServiceCard({service,index,lang,t}:{service:Service;index:number;lang:Lang;t:typeof en}){const Icon=icons[service.icon]||Code2;const codes=[t.services.codes.websites,t.services.codes.mobile,t.services.codes.architecture,t.services.codes.desktop,t.services.codes.api];return <article className="service-card"><div className="service-card-head"><span className="service-icon"><Icon size={20}/></span><span className="service-code" dir="ltr">{String(index+1).padStart(2,'0')} // {codes[index]}</span></div><h3>{service.title[lang]}</h3><p>{service.description[lang]}</p><ul>{service.bullets[lang].map(bullet=><li key={bullet}>{bullet}</li>)}</ul><a className="button button-outline service-quote" href={emailHref(lang, t.services.emailSubject.replace('{service}', service.title[lang]))} dir={lang==='ar'?'rtl':'ltr'}>{t.services.quote}</a></article>}

function MatrixRain(){const canvasRef=useRef<HTMLCanvasElement>(null);useEffect(()=>{const canvas=canvasRef.current;const context=canvas?.getContext('2d');if(!canvas||!context)return;const glyphs='アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワ012345789{}[]<>/';let width=0,height=0,drops:number[]=[];let frame=0,lastFrame=0;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const resize=()=>{const bounds=canvas.getBoundingClientRect();const ratio=Math.min(window.devicePixelRatio||1,1.5);width=bounds.width;height=bounds.height;canvas.width=Math.floor(width*ratio);canvas.height=Math.floor(height*ratio);context.setTransform(ratio,0,0,ratio,0,0);context.font='12px "JetBrains Mono", monospace';drops=Array.from({length:Math.ceil(width/19)},()=>reduced?Math.random()*Math.max(1,height/15):Math.random()*-height/15);context.clearRect(0,0,width,height);if(reduced)drawStatic()};const drawStatic=()=>{context.fillStyle='rgba(124,108,255,.28)';drops.forEach((y,column)=>{const char=glyphs[Math.floor(Math.random()*glyphs.length)];context.fillText(char,column*19,y*15)})};const animate=(time:number)=>{if(time-lastFrame>45){lastFrame=time;context.fillStyle='rgba(8,10,15,.12)';context.fillRect(0,0,width,height);drops.forEach((y,column)=>{const char=glyphs[Math.floor(Math.random()*glyphs.length)];context.fillStyle=Math.random()>.985?'rgba(200,197,255,.8)':'rgba(124,108,255,.38)';context.fillText(char,column*19,y*15);if(y*15>height&&Math.random()>.975)drops[column]=0;else drops[column]=y+.34+Math.random()*.22})}frame=window.requestAnimationFrame(animate)};resize();const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;observer?.observe(canvas);if(!observer)window.addEventListener('resize',resize);if(!reduced)frame=window.requestAnimationFrame(animate);return()=>{window.cancelAnimationFrame(frame);observer?.disconnect();if(!observer)window.removeEventListener('resize',resize)}},[]);return <canvas ref={canvasRef} className="matrix-rain" aria-hidden="true"/>}



export default function App() {

  const [lang, setLang] = useState<Lang>(() => {

    const saved = readStored<Lang | null>('portfolio-language', null)

    if (saved && ['en','fr','ar'].includes(saved)) return saved

    const browser = typeof navigator !== 'undefined' ? navigator.language.slice(0,2) : 'en'

    return browser === 'fr' || browser === 'ar' ? browser : 'en'

  })

  const [dark, setDark] = useState(() => readStored('portfolio-dark', true))

  const [mobileOpen, setMobileOpen] = useState(false)

  const [toast, setToast] = useState('')

  const [progress, setProgress] = useState(0)

  const [chatReady, setChatReady] = useState(false)

  const [commandOpen, setCommandOpen] = useState(false)

  const t = translations[lang]

  const rtl = lang === 'ar'

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = rtl ? 'rtl' : 'ltr'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('portfolio-language', JSON.stringify(lang)); localStorage.setItem('portfolio-dark', JSON.stringify(dark)) } catch { /* storage can be unavailable */ } }, [lang, dark, rtl])

  useEffect(() => { const update = () => { const line = document.querySelector('.timeline'); const bounds = line?.getBoundingClientRect(); if (!bounds) return; const range = bounds.height + window.innerHeight * .45; setProgress(Math.max(0, Math.min(100, (window.innerHeight * .72 - bounds.top) / range * 100))) }; window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); update(); return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) } }, [])

  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return; const mobile = window.matchMedia('(max-width: 720px)').matches; const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) } }), { threshold: .08, rootMargin: '0px 0px -24px 0px' }); const selector = mobile ? '.section-block' : '.section-block,.project-card,.skill-card,.timeline-item,.certificate-card'; document.querySelectorAll(selector).forEach(element => { element.classList.add('scroll-reveal'); observer.observe(element) }); return () => observer.disconnect() }, [])

  useEffect(() => { const marquees = document.querySelectorAll<HTMLElement>('.focus-ticker,.stack-strip'); if (!('IntersectionObserver' in window)) return; const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.toggleAttribute('data-paused', !entry.isIntersecting)), { rootMargin: '120px 0px' }); marquees.forEach(element => observer.observe(element)); return () => observer.disconnect() }, [])

  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(''), 2000); return () => window.clearTimeout(timer) }, [toast])

  useEffect(() => { const timer = window.setTimeout(() => setChatReady(true), 1200); return () => window.clearTimeout(timer) }, [])

  useEffect(() => { const handleKey = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setCommandOpen(open => !open) } }; window.addEventListener('keydown', handleKey); return () => window.removeEventListener('keydown', handleKey) }, [])

const anchors = { about: 'about', services: 'services', skills: 'skills', projects: 'projects', competitions: 'competitions', journey: 'journey', certificates: 'certificates', github: 'github', experience: 'experience', contact: 'contact' }

const nav: (keyof typeof anchors)[] = ['about','services','skills','projects','competitions','journey','certificates','github','experience','contact']

  const copyEmail = async () => { try { await navigator.clipboard.writeText(profile.email); setToast('Copied!') } catch { window.location.href = emailHref(lang) } }

  const closeMenu = () => setMobileOpen(false)

  return <div className="app-shell"><MatrixRain/>

    <header className="navbar"><a className="brand" href="#top" onClick={closeMenu}><span className="brand-mark">MB</span><span>mohammed<span className="brand-dot">.</span></span></a>

      <nav className={mobileOpen ? 'nav-links open' : 'nav-links'} aria-label={t.a11y.mainNav}>{nav.map(key => <a key={key} href={`#${anchors[key]}`} onClick={closeMenu}>{t.nav[key]}</a>)}</nav>

      <div className="nav-tools"><button className="icon-button command-trigger" aria-label={t.command.open} onClick={() => setCommandOpen(true)}><Search size={18}/></button><div className="language-switch" aria-label={t.a11y.chooseLanguage}>{(['en','fr','ar'] as Lang[]).map((l,i)=><React.Fragment key={l}>{i>0&&<span aria-hidden="true">|</span>}<button aria-pressed={lang===l} onClick={()=>setLang(l)}>{l.toUpperCase()}</button></React.Fragment>)}</div><button className="icon-button" aria-label={dark ? t.a11y.themeToLight : t.a11y.themeToDark} onClick={()=>setDark(!dark)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><a className="button button-small button-primary cv-nav" href={cvUrl(lang)} download>{t.hero.cv}</a><button className="icon-button menu-toggle" aria-label={t.a11y.toggleNav} onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={20}/> : <Menu size={20}/>}</button></div>

    </header>

    <main id="top">

      <div className="boot-line section-wrap" dir="ltr"><span>{t.hero.initializing}</span></div>

      <figure className="hero-photo-card"><img src={assetUrl('Profile-120x150.webp')} srcSet={`${assetUrl('Profile-120x150.webp')} 1x, ${assetUrl('Profile-240x300.webp')} 2x`} alt={`${profile.name} ${t.a11y.profilePhoto}`} width={120} height={150} loading="eager" fetchPriority="high" decoding="async"/></figure>

      <section className="hero section-wrap"><div className="hero-content"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/>{t.hero.eyebrow}</div><div className="open-to-badge"><span className="pulse-dot"/>{t.hero.openToPfe}</div><h1>{profile.name}<br/><span>{t.about.profileTitle}</span></h1><h2 className="hero-tagline">{t.hero.title}</h2><p className="hero-pitch">{t.hero.pitch}</p><div className="availability"><span className="pulse-dot"/>{t.hero.available}</div><div className="hero-actions"><div className="cv-actions"><a className="button button-primary" href={assetUrl(profile.cv.en)} download aria-label={t.hero.cvEn}>{t.hero.cvEn}<ArrowDown size={16}/></a><a className="button button-primary" href={assetUrl(profile.cv.fr)} download aria-label={t.hero.cvFr}>{t.hero.cvFr}<ArrowDown size={16}/></a></div><a className="button button-outline" href="#contact">{t.hero.contact}</a><a className="text-link" href="#projects">{t.hero.projects}<span>↗</span></a></div><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="linkedin-icon">in</a><a href={profile.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube/></a><a href={emailHref(lang)} aria-label="Email"><Mail/></a></div></div><div className="hero-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="code-window"><div className="window-bar"><i/><i/><i/><span>developer.ts</span></div><div className="code-lines"><p><span className="code-purple">const</span> <span className="code-teal">developer</span> = {'{'}</p><p className="indent"><span className="code-blue">name</span>: <span className="code-yellow">"Mohammed"</span>,</p><p className="indent"><span className="code-blue">focus</span>: [</p><p className="indent more"><span className="code-yellow">"Backend systems"</span>,</p><p className="indent more"><span className="code-yellow">"Useful products"</span></p><p className="indent">],</p><p className="indent"><span className="code-blue">building</span>: <span className="code-teal">true</span></p><p>{'}'}<span className="cursor">▍</span></p></div><div className="floating-chip"><span className="pulse-dot"/>{t.hero.floatingChip}</div></div><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/></div><div className="stack-strip"><span className="stack-label">{t.hero.stack}</span><div className="stack-scroll">{[...profile.stack,...profile.stack].map((s,i)=><span key={`${s}-${i}`}>{s}</span>)}</div></div></div></section>

      <StatsRow t={t}/>

      <section id="about" className="section-wrap section-block"><SectionHeading eyebrow={`[ SEC_01 // ${t.sections.about} ]`} title={t.about.title}/><div className="about-grid"><div className="about-copy"><p className="about-lead">{t.about.lead}</p><p>{t.about.body}</p><h3>{t.about.strengths}</h3><div className="strength-grid">{t.about.strengthsList.map(s=><div className="strength-item" key={s}><span className="check-mark"><Check size={14}/></span>{s}</div>)}</div></div><aside className="facts-card"><h3>{t.about.facts}</h3>{profile.facts.map(f=><div className="fact-row" key={f.key}><span>{t.about[f.key as keyof typeof t.about]}</span>{f.key==='languages'?<div className="language-chips">{t.about.languageNames.map(name=><span className="language-chip" key={name}>{name}</span>)}</div>:f.key==='status'?<AvailabilityStatus t={t} compact/>:<strong>{f.value}</strong>}</div>)}</aside></div></section>

      <FocusTicker items={t.ticker} lang={lang}/>

      <section id="services" className="section-wrap section-block"><SectionHeading eyebrow={`[ SEC_02 // ${t.sections.services} ]`} title={t.services.title} subtitle={t.services.subtitle}/><div className="services-grid">{services.map((service,index)=><ServiceCard key={service.id} service={service} index={index} lang={lang} t={t}/>)}</div></section>

      <section id="skills" className="section-wrap section-block"><SectionHeading eyebrow={`[ SEC_03 // ${t.sections.skills} ]`} title={t.skills.title} subtitle={t.skills.subtitle}/><div className="skills-grid">{skills.map((group,index)=>{const Icon=icons[group.icon]||Code2;return <article className="skill-card" key={group.title}><div className="skill-card-head"><span className="skill-icon"><Icon size={20}/></span><span className="mono-index">0{index+1}</span></div><h3>{t.skills.groupTitles[index]}</h3><div className="chip-list">{group.items.map(item=><span className="chip" key={item}>{item}</span>)}</div></article>})}</div></section>

      <section id="projects" className="section-wrap section-block"><Suspense fallback={<SectionFallback t={t}/>}><ProjectsSection lang={lang} t={t}/></Suspense></section>

      <section id="competitions" className="section-wrap section-block"><Suspense fallback={<SectionFallback t={t}/>}><CompetitionsSection lang={lang} t={t}/></Suspense></section>

      <CaseStudiesSection lang={lang} t={t}/>

      <section id="journey" className="section-wrap section-block"><SectionHeading eyebrow={`[ SEC_05 // ${t.sections.journey} ]`} title={t.journey.title} subtitle={t.journey.subtitle}/><div className="timeline"><div className="timeline-track"><div className="timeline-fill" style={{height:`${progress}%`}}/></div>{timeline.map((entry,i)=>{const Icon=icons[entry.icon]||Sparkles;return <article className={`timeline-item ${i%2?'right':''}`} key={`${entry.date}-${entry.title.en}`}><span className="timeline-node"><Icon size={16}/></span><div className="timeline-card"><span className="timeline-date">{entry.date}</span><h3>{entry.title[lang]}</h3><p>{entry.text[lang]}</p></div></article>})}</div></section>

      <Suspense fallback={<div className="quote-fallback" aria-hidden="true"/>}><QuoteSection lang={lang} t={t}/></Suspense>

      <section id="certificates" className="section-wrap section-block"><Suspense fallback={<SectionFallback t={t}/>}><CertificatesSection lang={lang} t={t}/></Suspense></section>

      <Suspense fallback={<SectionFallback t={t}/>}><GithubActivitySection lang={lang} t={t}/></Suspense>

      <TestimonialsSection lang={lang} t={t}/>
      <NotesSection lang={lang} t={t}/>

      <section id="experience" className="section-wrap section-block"><SectionHeading eyebrow={`[ SEC_09 // ${t.sections.experience} ]`} title={t.experience.title}/><div className="experience-grid"><div><h3 className="column-heading"><BriefcaseBusiness size={18}/>{t.experience.work}</h3><Experience title={t.experience.roles[0]} org="Teltra Connecting Things" date="Dec 2025 – Jun 2026" detail={t.experience.details[0]}/><Experience title={t.experience.roles[1]} org="Mostaql, Workana" date={`2025 – ${t.experience.present}`} detail={t.experience.details[1]}/><Experience title={t.experience.roles[2]} org="ENSA" date="Jun 2025" detail={t.experience.details[2]}/></div><div><h3 className="column-heading"><GraduationCap size={20}/>{t.experience.education}</h3><Experience title={t.experience.roles[3]} org="ENSAF · Fès" date={`2022 – ${t.experience.present}`} detail={t.experience.details[3]}/><Experience title={t.experience.roles[4]} org="Lycée Prince Moulay Hassan, Fès" date="2022" detail={t.experience.details[4]}/></div></div></section>

      <section id="contact" className="section-wrap section-block contact-section"><div className="contact-panel"><div className="contact-intro"><span className="eyebrow" dir="ltr">[ SEC_10 // {t.sections.contact} ]</span><span className="contact-prompt">{t.contact.eyebrow}</span><h2>{t.contact.title}</h2><AvailabilityStatus t={t}/><p>{t.contact.text}</p><a className="button button-primary" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer"><Mail size={17}/>{t.contact.email}</a></div><div className="contact-grid"><ContactCard label={t.contact.email} value={profile.email} href={gmailComposeUrl} icon={<Mail/>}/>{profile.phone!=='[PHONE_OPTIONAL]'&&<ContactCard label={t.contact.phone} value={profile.phone} href={whatsappHref(profile.phone)} icon={<Smartphone/>}/>}<ContactCard label={t.contact.linkedin} value="linkedin.com/in/mohammed-bourass-39538a293" href={profile.linkedin} icon={<span className="contact-in">in</span>}/><ContactCard label={t.contact.github} value="github.com/mohammedbourass-youssef" href={profile.github} icon={<Github/>}/><ContactCard label={t.contact.telegram} value="t.me/mb0629" href={profile.telegram} icon={<Send/>}/><ContactCard label={t.contact.instagram} value="@mohammed_youssef_bourass" href={profile.instagram} icon={<Instagram/>}/><ContactCard label={t.contact.youtube} value="@mohammedBourassProjects" href={profile.youtube} icon={<Youtube/>}/>{profile.mostaql&&<ContactCard label={t.contact.mostaql} value={profile.mostaql} href={profile.mostaql} icon={<ExternalLink/>}/ >}{profile.workana&&<ContactCard label={t.contact.workana} value={profile.workana} href={profile.workana} icon={<ExternalLink/>}/>}</div><button className="copy-email" onClick={copyEmail}><Copy size={14}/>{t.contact.copy}</button></div></section>

    </main>

    <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">MB</span><span>mohammed<span className="brand-dot">.</span></span></a><span>© 2026 Mohammed Bourass · {t.footer.built} · <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a> · <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={profile.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></span><span className="footer-availability" dir={lang==='ar'?'rtl':'ltr'}>{t.footer.availability}</span><div className="footer-right"><div className="language-switch" aria-label={t.a11y.chooseLanguage}>{(['en','fr','ar'] as Lang[]).map((l,i)=><React.Fragment key={l}>{i>0&&<span>|</span>}<button aria-pressed={lang===l} onClick={()=>setLang(l)}>{l.toUpperCase()}</button></React.Fragment>)}</div><a className="top-button" href="#top" aria-label={t.footer.top}><ArrowUp size={17}/></a></div></footer>

    <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} sections={nav.map(key => ({ id: anchors[key], label: t.nav[key] }))} lang={lang} t={t} dark={dark} onToggleTheme={() => setDark(!dark)}/>

    {toast&&<div className="toast" role="status"><Check size={16}/>{toast}</div>}

    {chatReady && <Suspense fallback={null}><ChatWidget lang={lang} t={t} /></Suspense>}

  </div>

}



function Experience({title,org,date,detail}:{title:string;org:string;date:string;detail:string}){return <article className="experience-item"><div className="experience-marker"/><div className="experience-meta"><h4>{title}</h4><span>{date}</span></div><strong>{org}</strong>{detail&&<p>{detail}</p>}</article>}

function ContactCard({label,value,href,icon}:{label:string;value:string;href:string;icon:React.ReactNode}){return <a className="contact-card" href={href} target="_blank" rel="noopener noreferrer"><span className="contact-icon">{icon}</span><span><small>{label}</small><strong>{value}</strong></span><ExternalLink size={13}/></a>}