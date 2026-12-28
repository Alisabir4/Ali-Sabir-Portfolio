import { lazy, Suspense, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Bot, BrainCircuit, Check, Code2, Github, Layers3, Linkedin, Mail, Menu, MessageCircle, Network, ScanEye, Sparkles, Workflow, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { company } from './config'
import { getInquiryValidationError, isFormSubmitSuccess } from './contactForm'

const HeroScene3D = lazy(() => import('./HeroScene3D'))
const nav = [['Home', 'home'], ['Services', 'services'], ['Solutions', 'solutions'], ['Projects', 'projects'], ['About', 'about'], ['Contact', 'contact']]
const services = [
  { icon: Workflow, title: 'AI Business Automation', text: 'Reduce repetitive work with reliable workflows shaped around your operations.' },
  { icon: BrainCircuit, title: 'AI Agents', text: 'Create task-focused agents that use business tools with clear controls and handoffs.' },
  { icon: Network, title: 'n8n Workflow Automation', text: 'Connect business apps and automate recurring tasks with tailored n8n workflows.' },
  { icon: MessageCircle, title: 'AI Chatbots', text: 'Answer common questions and route requests using your approved support information.' },
  { icon: Layers3, title: 'RAG & LLM Applications', text: 'Make business documents searchable through retrieval and language model applications.' },
  { icon: ScanEye, title: 'Computer Vision', text: 'Analyze images or video for inspection, detection, and classification tasks.' },
  { icon: Code2, title: 'Web Application Development', text: 'Build responsive web applications for customers, staff, and business processes.' },
  { icon: Bot, title: 'Python & Backend Development', text: 'Develop APIs, integrations, and backend services for your digital systems.' },
]
const businessSolutions = [
  { icon: Workflow, title: 'Automate repetitive tasks', text: 'For example, capture form details and prepare routine records for staff review.' },
  { icon: MessageCircle, title: 'Manage customer inquiries', text: 'Sort incoming questions, suggest approved answers, and route complex requests.' },
  { icon: ArrowRight, title: 'Streamline lead management', text: 'Collect enquiries, notify an owner, and schedule a follow-up reminder.' },
  { icon: Network, title: 'Connect business applications', text: 'Move selected information between the tools a team already uses.' },
  { icon: BrainCircuit, title: 'Build internal assistants', text: 'Help staff find answers across approved documents, with a clear path to human review.' },
  { icon: Sparkles, title: 'Improve operations', text: 'Map handoffs and exceptions, then automate the steps that are safe to standardize.' },
]
const projects: { title: string; category: string; description: string; icon: LucideIcon; demo?: string; github?: string }[] = [
  { title: 'AI RAG Chatbot', category: 'RAG · Document Intelligence', description: 'Document-based AI assistant using RAG, semantic search, embeddings and LLM integration.', icon: BrainCircuit, demo: 'https://ai-rag-chatbot-zajiefnfvflgkxawvvd4bz.streamlit.app/' },
  { title: 'JobPilot AI', category: 'Agentic AI · Career Assistant', description: 'Agentic AI career assistant for CV analysis, job matching and career guidance.', icon: Bot, demo: 'https://jobpilot-ai-mtzkdyi5eceaccoc7g6o5r.streamlit.app/' },
  { title: 'AI Codebase Analyzer', category: 'AI · Developer Tools', description: 'AI-powered developer tool for analyzing and understanding software codebases.', icon: Code2, demo: 'https://alisabir4-9lydluyxapccruen6teqj3.streamlit.app/' },
  { title: 'AI Chatbot', category: 'Conversational AI', description: 'Project preview. Demo link not configured.', icon: MessageCircle },
  { title: 'DocuMind AI', category: 'Document AI', description: 'Project preview. Demo link not configured.', icon: Layers3 },
  { title: 'CareerTutor AI', category: 'Career Tools', description: 'Project preview. Demo link not configured.', icon: Sparkles },
  { title: 'VisionTrack AI', category: 'Computer Vision', description: 'Project preview. Demo link not configured.', icon: ScanEye },
]
const workflowExamples = [
  { title: 'Customer inquiry routing', icon: MessageCircle, eyebrow: 'CUSTOMER SUPPORT · EXAMPLE FLOW', description: 'An incoming question is organized, matched to the right support path, and tracked to its next step.', tags: ['Inquiry intake', 'Team routing'], steps: [['Receive a question', 'Collect a request from chat, email, or a website form.'], ['Identify the topic', 'Use clear categories to understand what help is needed.'], ['Route to support', 'Send the request to the appropriate team or queue.'], ['Track the response', 'Keep ownership and follow-up visible.']] },
  { title: 'Lead follow-up', icon: Workflow, eyebrow: 'SALES OPERATIONS · EXAMPLE FLOW', description: 'A new lead is captured with context and routed so the next action is easy to see.', tags: ['Lead capture', 'Follow-up reminder'], steps: [['Capture a lead', 'Collect contact and request details from an intake form.'], ['Add context', 'Associate the request with its source and area of interest.'], ['Notify an owner', 'Route the lead to the appropriate person or team.'], ['Schedule follow-up', 'Create a reminder for the next conversation.']] },
  { title: 'Connected operations', icon: Network, eyebrow: 'BUSINESS AUTOMATION · EXAMPLE FLOW', description: 'Information moves between business tools while important decisions stay visible to the team.', tags: ['App connections', 'Human review'], steps: [['Start a process', 'Trigger an action from a request or business event.'], ['Connect the tools', 'Pass relevant information between approved applications.'], ['Review exceptions', 'Surface cases that need a person to make a decision.'], ['Record the outcome', 'Keep the status and next step available to the team.']] },
]

function pageFromPath(path: string) {
  const route = path.replace(/\/+$/, '').toLowerCase() || '/'
  return ['/', '/services', '/solutions', '/projects', '/about', '/contact'].includes(route) ? route.slice(1) || 'home' : 'home'
}

function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: ReactNode; copy: string }) {
  return <section className="page-intro section-shell"><Reveal><span className="section-label">{eyebrow}</span><h1>{title}</h1><p>{copy}</p></Reveal><div className="page-intro-orb" aria-hidden="true"><i /><i /><i /></div></section>
}

function ProjectInquiryLink({ className, children }: { className: string; children: ReactNode }) {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    if (location.pathname === '/contact' && location.hash === '#contact-form') {
      requestAnimationFrame(() => document.getElementById('contact-form')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }))
    }
  }, [location.pathname, location.hash, reduceMotion])
  return <Link className={className} to="/contact#contact-form" onClick={() => {
    if (location.pathname === '/contact') requestAnimationFrame(() => document.getElementById('contact-form')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }))
  }}>{children}</Link>
}

function Brand({ footer = false }) {
  return <Link className={`brand ${footer ? 'brand-footer' : ''}`} to="/" aria-label={`${company.name}, home`}><span className="brand-symbol"><i /><i /></span><span>FURRA<span className="brand-x">-X</span><small>TECHNOLOGY</small></span></Link>
}

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={`reveal ${className}`} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduceMotion ? 0 : 0.65, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
}

function ServiceCard({ icon: Icon, title, text, index }: { icon: LucideIcon; title: string; text: string; index: number }) {
  const reduced = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), { stiffness: 190, damping: 22, mass: 0.6 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 190, damping: 22, mass: 0.6 })
  function tilt(event: React.PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    rotateX.set(-y * 7)
    rotateY.set(x * 7)
  }
  return <Reveal className="service-card-reveal" delay={index * 0.035}><motion.article className="service-card" style={{ rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }} onPointerMove={tilt} onPointerLeave={() => { rotateX.set(0); rotateY.set(0) }}>
    <div className="service-top"><span className="service-icon"><Icon size={19} /></span><span className="service-count">0{index + 1}</span></div><h3>{title}</h3><p>{text}</p><ArrowUpRight className="service-arrow" size={16} />
  </motion.article></Reveal>
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const reduced = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), { stiffness: 190, damping: 22, mass: 0.6 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 190, damping: 22, mass: 0.6 })
  function tilt(event: React.PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    rotateX.set(-((event.clientY - rect.top) / rect.height - 0.5) * 6)
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 6)
  }
  const Icon = project.icon
  return <Reveal className="project-reveal" delay={index * 0.035}><motion.article className="project-card" style={{ rotateX, rotateY, transformPerspective: 900 }} onPointerMove={tilt} onPointerLeave={() => { rotateX.set(0); rotateY.set(0) }}>
    {project.demo ? <div className="project-visual"><iframe src={`${project.demo}?embed=true`} title={`${project.title} live application preview`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" tabIndex={-1} aria-hidden="true" /><span>LIVE APPLICATION</span></div> : <div className="project-visual project-visual-pending"><Icon size={26} /><span>Preview in development</span></div>}<div className="project-card-top"><span className="project-category">{project.category}</span><span className="project-index">0{index + 1}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-actions">{project.demo ? <a className="button button-primary" href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={15} /></a> : <span className="project-preview">No verified demo</span>}{project.github && <a className="project-github" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a>}</div>
  </motion.article></Reveal>
}

function ProjectShowcase() {
  return <section className="projects section-shell" id="work"><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div></section>
}

function BusinessSolutions() {
  return <section className="business-solutions section-shell" id="solutions"><div className="section-head"><Reveal><span className="section-label">BUSINESS SOLUTIONS · EXAMPLES</span><h2>Automation for<br /><span>everyday work.</span></h2></Reveal></div><div className="business-grid">{businessSolutions.map(({icon: Icon,title,text}, index) => <Reveal className="business-card" key={title} delay={index * .035}><span><Icon size={18} /></span><h3>{title}</h3><p>{text}</p></Reveal>)}</div></section>
}

function WorkflowShowcase() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const example = workflowExamples[active]
  return <section className="workflow-showcase section-shell" id="workflow">
    <div className="workflow-heading"><Reveal><span className="section-label">WORKFLOW EXAMPLES</span><h2>From request<br /><span>to next step.</span></h2><p>Illustrative patterns for customer support, sales, and connected operations.</p></Reveal></div>
    <div className="workflow-tabs" role="group" aria-label="Example workflow concepts">{workflowExamples.map(({ title, icon: Icon, eyebrow }, index) => <button key={title} className={active === index ? 'workflow-tab is-active' : 'workflow-tab'} type="button" aria-pressed={active === index} onClick={() => setActive(index)}><span className="workflow-tab-icon"><Icon size={18} /></span><span><small>{eyebrow}</small><b>{title}</b></span><ArrowUpRight size={15} /></button>)}</div>
    <AnimatePresence mode="wait" initial={false}><motion.div key={example.title} className="workflow-example" aria-live="polite" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduced ? 0 : 0.28 }}>
      <div className="workflow-example-head"><div><span className="example-eyebrow">{example.eyebrow}</span><h3>{example.title}</h3><p>{example.description}</p><div className="example-tags">{example.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><div className="workflow-status"><i /> ILLUSTRATIVE CONCEPT</div></div>
      <div className="workflow-track"><svg viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><motion.path d="M50 40 H950" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduced ? 0 : 0.9, ease: 'easeInOut' }} /></svg>{example.steps.map(([title, detail], index) => <motion.div className="workflow-step" key={title} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.32, delay: reduced ? 0 : index * 0.09 }}><span className="workflow-node"><span>{String(index + 1).padStart(2, '0')}</span></span><b>{title}</b><small>{detail}</small></motion.div>)}</div>
    </motion.div></AnimatePresence>
  </section>
}

function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'sending') return
    setError('')
    const form = event.currentTarget
    const data = new FormData(form)
    const inquiry = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      company: String(data.get('company') || '').trim(),
      service: String(data.get('service') || '').trim(),
      message: String(data.get('message') || '').trim(),
      _subject: 'New Furra-X project inquiry',
    }
    const validationError = getInquiryValidationError(inquiry)
    if (validationError) {
      setError(validationError)
      setState('error')
      return
    }
    setState('sending')
    try {
      const response = await fetch(company.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
      })
      const result: unknown = await response.json().catch(() => null)
      if (!isFormSubmitSuccess(response.ok, result)) throw new Error('Your inquiry could not be submitted. Please try again or email us directly.')
      setState('sent'); form.reset()
    } catch { setError('Your inquiry could not be submitted. Please try again or email us directly.'); setState('error') }
  }
  return <form className="contact-form" onSubmit={submit} noValidate>
    <div className="form-row"><label>Your Name<input name="name" autoComplete="name" required placeholder="Name" disabled={state === 'sending'} /></label><label>Email Address<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" disabled={state === 'sending'} /></label></div>
    <div className="form-row"><label>Company <span className="optional">OPTIONAL</span><input name="company" autoComplete="organization" placeholder="Company name" disabled={state === 'sending'} /></label><label>What Can We Help With?<select name="service" defaultValue="" required disabled={state === 'sending'}><option value="" disabled>Select a service</option>{services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}<option value="Other">Other</option></select></label></div>
    <label>Project Details<textarea name="message" rows={4} required placeholder="Tell us a little about what you would like to improve." disabled={state === 'sending'} /></label>
    <button className="button button-primary submit-button" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Submitting…' : 'Submit Inquiry'} {state === 'sent' ? <Check size={16} /> : <ArrowRight size={16} />}</button>
    {state === 'sent' && <p className="form-feedback" role="status">Thank you! Your project inquiry has been submitted successfully. We will get back to you soon.</p>}
    {error && <p className="form-error" role="alert">{error}</p>}
    <p className="form-email-fallback"><a href={`mailto:${company.email}`}>Email your inquiry instead <ArrowUpRight size={14} /></a></p>
  </form>
}


function RouteContent({ page, webglEnabled, reduceMotion }: { page: string; webglEnabled: boolean; reduceMotion: boolean | null }) {
  return <AnimatePresence mode="wait" initial={false}><motion.main key={page} id="main" initial={reduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: reduceMotion ? 0 : 0.24 }}>      {(page === 'home') && <>
      <section className="hero" id="home"><div className="hero-glow glow-one" /><div className="hero-glow glow-two" /><div className="hero-grid" />
        <div className="hero-inner"><motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7, ease: 'easeOut' }}><div className="eyebrow"><span className="eyebrow-pulse" /> FURRA-X TECHNOLOGY <span className="eyebrow-place">· PAKISTAN & GLOBAL</span></div><h1>Intelligent Technology.<br /><span>Smarter Business.</span></h1><p className="hero-text">We help businesses automate operations and build intelligent digital solutions using AI, automation and modern software.</p><div className="hero-actions"><Link className="button button-secondary" to="/services">Explore Our Services <ArrowRight size={16} /></Link><ProjectInquiryLink className="button button-primary">Project Inquiry <ArrowUpRight size={16} /></ProjectInquiryLink></div></motion.div>
          <motion.div className={`hero-art ${webglEnabled ? 'with-webgl' : ''}`} aria-label="Connected business systems orchestrated through the Furra-X AI layer" initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.12, ease: 'easeOut' }}><div className="hero-diagram-heading"><span>CONNECTED BUSINESS SYSTEMS</span><b>One coordinated operation</b></div><div className="hero-diagram-lines" aria-hidden="true"><i /><i /><i /></div><div className="hero-canvas">{webglEnabled && <Suspense fallback={<div className="scene-css-fallback"><span className="fallback-orb" /><i className="fallback-ring ring-a" /><i className="fallback-ring ring-b" /></div>}><HeroScene3D /></Suspense>}</div><div className="scene-css-fallback"><span className="fallback-orb" /><i className="fallback-ring ring-a" /><i className="fallback-ring ring-b" /><span className="fallback-spark spark-a" /><span className="fallback-spark spark-b" /></div><div className="art-orbit orbit-outer" /><div className="art-orbit orbit-inner" /><div className="art-core"><span>FX</span><i /></div><div className="art-node node-a"><Workflow size={18} /></div><div className="art-node node-b"><BrainCircuit size={18} /></div><div className="art-node node-c"><Code2 size={18} /></div><div className="art-node node-d"><Network size={18} /></div><div className="art-tag tag-one">AUTOMATION <span>↗</span></div><div className="art-tag tag-two"><i /> SYSTEMS CONNECTED</div><div className="diagram-label diagram-input"><span>INPUT</span><b>Business tools</b><small>CRM · Email · Data</small></div><div className="diagram-label diagram-output"><span>OUTPUT</span><b>Coordinated work</b><small>Clear next steps</small></div><div className="art-lines" /></motion.div>
        </div><div className="hero-footnote"><span>AI · AUTOMATION · SOFTWARE</span><span>DESIGNED AROUND YOUR OPERATIONS</span></div>
      </section>
      <section className="home-capabilities section-shell"><span className="section-label">CAPABILITIES</span><div><article><span>01</span><h2>Automate work</h2><p>Replace repetitive steps with connected workflows.</p></article><article><span>02</span><h2>Apply AI</h2><p>Put assistants and language models to practical use.</p></article><article><span>03</span><h2>Build software</h2><p>Develop the applications and services your process needs.</p></article></div><Link className="text-link" to="/services">View all services <ArrowRight size={15} /></Link></section>
      </>}
      {(page === 'services') && <PageIntro eyebrow="SERVICES" title={<>Technology for<br /><span>business operations.</span></>} copy="AI automation, application development, and integrations designed around your existing processes." />}
      {(page === 'projects') && <PageIntro eyebrow="PROJECTS" title={<>Software in<br /><span>practice.</span></>} copy="Explore live applications and project previews from Furra-X Technology." />}
      {(page === 'about') && <PageIntro eyebrow="ABOUT FURRA-X" title={<>AI automation<br /><span>and software.</span></>} copy="A technology company building practical systems for businesses in Pakistan and internationally." />}
      {(page === 'solutions') && <BusinessSolutions />}
      {(page === 'projects') && <ProjectShowcase />}
      {(page === 'solutions') && <WorkflowShowcase />}
      {(page === 'services') && <section className="services section-shell" id="services"><div className="service-grid">{services.map((service, index) => <ServiceCard key={service.title} {...service} index={index} />)}</div></section>}
      {(page === 'about') && <>
      <section className="approach"><div className="section-shell approach-inner"><Reveal><span className="section-label">04 — HOW WE WORK</span><h2>Start with the<br /><span>real problem.</span></h2><p className="approach-desc">Good solutions begin with understanding the people, tools, and everyday work behind a challenge.</p></Reveal><div className="steps">{[['01','Understand','We map the current process, goals, and constraints together.'],['02','Design','We shape a practical solution and agree on what success looks like.'],['03','Build','We develop, connect, and refine the system with your team.'],['04','Improve','We make room for feedback and the next useful iteration.']].map(([n,t,d])=><Reveal className="step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={15} /></Reveal>)}</div></div></section>
      <section className="about section-shell" id="about"><Reveal className="about-heading"><span className="section-label">ABOUT THE COMPANY</span><h2>Company focus.<br /><span>Mission and vision.</span></h2></Reveal><div className="about-content"><Reveal><p className="about-lead">Furra-X Technology is a founder-led company based in Pakistan.</p><p>We design automation and software around how each team works, with clear handoffs and practical tools.</p></Reveal><div className="about-pillars">{[['MISSION','Make useful automation accessible to businesses.'],['VISION','Give people more time for meaningful work.']].map(([t,d])=><Reveal className="pillar" key={t}><span>{t}</span><p>{d}</p></Reveal>)}</div></div><Reveal className="stack-row"><span>TOOLKIT</span><div>{['React','TypeScript','Python','n8n','LLMs & RAG','APIs','Computer Vision'].map(x=><i key={x}>{x}</i>)}</div></Reveal></section>
      </>}
      {page === 'contact' && <section className="contact section-shell" id="contact"><div className="contact-intro"><Reveal><span className="section-label">CONTACT</span><h2>Let's Build<br /><span>Something Smarter.</span></h2><p>Tell us about the workflow or software you need.</p><ProjectInquiryLink className="button button-primary contact-cta">Project Inquiry <ArrowRight size={16} /></ProjectInquiryLink><div className="contact-shortcuts"><a href={`mailto:${company.email}`}><Mail size={16} />{company.email}<ArrowUpRight size={13} /></a></div></Reveal></div><Reveal className="contact-panel"><div className="form-head"><span>PROJECT INQUIRY</span><span><i /> PRIVATE & DIRECT</span></div><div id="contact-form"><ContactForm /></div></Reveal></section>}  </motion.main></AnimatePresence>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const location = useLocation()
  const page = pageFromPath(location.pathname)
  const [webglEnabled, setWebglEnabled] = useState(false)
  useEffect(() => {
    const capability = window.matchMedia('(max-width: 760px), (pointer: coarse)')
    const update = () => setWebglEnabled(!reduceMotion && !capability.matches)
    update()
    capability.addEventListener('change', update)
    return () => capability.removeEventListener('change', update)
  }, [reduceMotion])
  useEffect(() => {
    setMenuOpen(false)
    const behavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth'
    if (location.pathname === '/contact' && location.hash === '#contact-form') {
      requestAnimationFrame(() => document.getElementById('contact-form')?.scrollIntoView({ behavior, block: 'start' }))
      return
    }
    window.scrollTo({ top: 0, behavior })
  }, [location.pathname, location.hash, reduceMotion])
  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'Furra-X Technology — Intelligent Technology. Smarter Business.',
      services: 'Services — Furra-X Technology',
      solutions: 'Solutions — Furra-X Technology',
      projects: 'Projects — Furra-X Technology',
      about: 'About — Furra-X Technology',
      contact: 'Contact — Furra-X Technology',
    }
    const descriptions: Record<string, string> = {
      home: 'We help businesses automate operations and build intelligent digital solutions using AI, automation and modern software.',
      services: 'AI business automation, AI agents, n8n workflows, chatbots, RAG, computer vision, and custom software.',
      solutions: 'Practical automation examples for customer support, sales follow-up, and operations.',
      projects: 'Furra-X AI projects with verified demos for RAG, career assistance, and codebase analysis.',
      about: 'A founder-led AI automation and software company based in Pakistan.',
      contact: 'Contact Furra-X Technology to discuss an automation or software project.',
    }
    document.title = titles[page]
    document.querySelector('meta[name="description"]')?.setAttribute('content', descriptions[page])
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', titles[page])
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', descriptions[page])
  }, [page])
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className={`page-shell page-${page}`}>
      <header className="header"><div className="nav-wrap"><Brand /><nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, id]) => <Link key={id} to={id === 'home' ? '/' : `/${id}`} aria-current={page === id ? 'page' : undefined}>{label}</Link>)}</nav>{page !== 'contact' && <ProjectInquiryLink className="nav-cta">Project Inquiry <ArrowUpRight size={15} /></ProjectInquiryLink>}<button className="menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button><AnimatePresence>{menuOpen && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: reduceMotion ? 0 : 0.22 }} onClick={() => setMenuOpen(false)}>{nav.map(([label, id]) => <Link key={id} to={id === 'home' ? '/' : `/${id}`} aria-current={page === id ? 'page' : undefined}>{label}<ArrowUpRight size={15} /></Link>)}</motion.nav>}</AnimatePresence></div></header>
      <Routes location={location}>
        <Route path="/" element={<RouteContent page="home" webglEnabled={webglEnabled} reduceMotion={reduceMotion} />} />
        <Route path="/services" element={<RouteContent page="services" webglEnabled={webglEnabled} reduceMotion={reduceMotion} />} />
        <Route path="/solutions" element={<RouteContent page="solutions" webglEnabled={webglEnabled} reduceMotion={reduceMotion} />} />
        <Route path="/projects" element={<RouteContent page="projects" webglEnabled={webglEnabled} reduceMotion={reduceMotion} />} />
        <Route path="/about" element={<RouteContent page="about" webglEnabled={webglEnabled} reduceMotion={reduceMotion} />} />
        <Route path="/contact" element={<RouteContent page="contact" webglEnabled={webglEnabled} reduceMotion={reduceMotion} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="footer"><div className="footer-main section-shell"><div className="footer-about"><Brand footer /><p>AI automation and software for business operations.</p></div><div className="footer-links"><span>CONTACT</span><a href={`mailto:${company.email}`}><Mail size={15} /> {company.email}</a></div><div className="footer-links"><span>EXPLORE</span>{nav.map(([label, id]) => <Link key={id} to={id === 'home' ? '/' : `/${id}`}>{label}</Link>)}</div><div className="footer-links"><span>CAPABILITIES</span>{services.slice(0, 4).map(service => <Link key={service.title} to="/services">{service.title}</Link>)}</div><div className="footer-links footer-social"><span>ELSEWHERE</span><a href={company.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} /></a><a href={company.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={12} /></a></div></div><div className="footer-bottom section-shell"><span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span><span>{company.tagline}</span><Link to="/">BACK TO HOME ↑</Link></div></footer>
    </div>
  </>
}

export default App
