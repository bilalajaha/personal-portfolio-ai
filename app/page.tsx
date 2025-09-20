"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Database,
  Cloud,
  Settings,
  Briefcase,
  GraduationCap,
  Award,
  Phone,
  MapPin,
} from "lucide-react"

import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type SkillItemData = { name: string; level: number; desc: string }

function SkillCategory({
  title,
  icon,
  gradient,
  items,
}: {
  title: string
  icon: React.ReactNode
  gradient: string
  items: SkillItemData[]
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`group relative overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm ${gradient}`}
    >
      <div className="flex items-center gap-2 px-5 pt-5">
        <div className="text-orange-600">{icon}</div>
        <h3 className="font-semibold">{title}</h3>
          </div>
      <div className="grid grid-cols-1 gap-3 p-5">
        {items.map((it) => (
          <SkillCard key={it.name} item={it} />)
        )}
        </div>
    </motion.div>
  )
}

function SkillCard({ item }: { item: SkillItemData }) {
  const level = Math.max(0, Math.min(100, item.level))
  const size = 56
  const stroke = 6
  const r = (size - stroke) / 2
  const circumference = 2 * Math.PI * r
  const offset = circumference * (1 - level / 100)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative"
    >
      <div className="group/flip relative w-full rounded-lg border border-border/60 bg-popover/40 p-3 transition-colors hover:bg-popover">
        {/* flip container */}
        <div className="relative h-20 [transform-style:preserve-3d] transition-transform duration-500 group-hover/flip:[transform:rotateY(180deg)]">
          {/* front */}
          <div className="absolute inset-0 grid grid-cols-[auto,1fr] items-center gap-3 px-1 [backface-visibility:hidden]">
            <div className="relative">
              <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="text-muted-foreground/20">
                <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth={stroke} fill="none" />
                <motion.circle
                  cx={size / 2}
                  cy={size / 2}
                  r={r}
                  stroke="url(#grad)"
                  strokeWidth={stroke}
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  whileInView={{ strokeDashoffset: offset }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: "easeInOut" }}
                  style={{ rotate: "-90deg", transformOrigin: "50% 50%" }}
                />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgb(234 88 12)" />
                    <stop offset="100%" stopColor="rgb(245 158 11)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="pointer-events-none absolute inset-0 grid place-items-center text-xs font-semibold">
                {level}%
              </div>
            </div>
            <div>
              <div className="font-medium leading-tight">{item.name}</div>
              <div className="text-xs text-muted-foreground">Proficiency</div>
            </div>
          </div>
          {/* back */}
          <div className="absolute inset-0 rotate-y-180 rounded-lg bg-foreground/5 p-3 [backface-visibility:hidden]">
            <div className="text-xs text-muted-foreground leading-relaxed">{item.desc}</div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

type Job = {
  id: string
  org: string
  role: string
  loc: string
  date: string
  side: "left" | "right"
  points: string[]
}

function TimelineItem({ job, index }: { job: Job; index: number; total: number }) {
  const isLeft = job.side === "left"
  const containerClasses = isLeft
    ? "md:pr-10 md:mr-1/2 md:text-right"
    : "md:pl-10 md:ml-1/2"

  return (
    <motion.div
      id={job.id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative"
    >
      {/* Dot */}
      <div className="absolute left-8 top-2 size-4 -translate-x-1/2 rounded-full bg-orange-500 ring-4 ring-background shadow md:left-1/2" />

      {/* Connector gradient segment (for visual flair near item) */}
      <div className="pointer-events-none absolute left-8 top-6 h-12 w-[3px] rounded-full bg-[linear-gradient(180deg,theme(colors.orange.500/.4),transparent)] md:left-1/2 md:-translate-x-1/2" />

      <div className={containerClasses}>
        <div className="md:max-w-[46%]">
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="group overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm"
          >
            <div className="flex items-start gap-3 p-5">
              <Briefcase className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-foreground">
                  <span className="text-orange-600">{job.org}</span>
                </h3>
                <p className="text-sm text-muted-foreground">{job.loc}</p>
              </div>
            </div>
            <div className="px-5 pb-4">
              <div className="mb-2">
                <h4 className="font-semibold text-foreground">{job.role}</h4>
                <p className="text-sm text-muted-foreground">{job.date}</p>
              </div>
              <div className="relative overflow-hidden">
                <ul className="text-sm text-muted-foreground space-y-2 transition-all duration-300 max-h-24 group-hover:max-h-64">
                  {job.points.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-card to-transparent group-hover:opacity-0 transition-opacity" />
              </div>
              <div className="pt-3">
                <a
                  href={`#${job.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    const anchor = document.getElementById(job.id)
                    if (!anchor) return
                    const rect = anchor.getBoundingClientRect()
                    window.scrollTo({ top: rect.top + window.scrollY - 88, behavior: "smooth" })
                  }}
                  className="text-xs text-orange-600 hover:underline"
                >
                  Permalink
            </a>
          </div>
        </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

type Project = {
  id: string
  title: string
  category: "web" | "backend" | "wordpress" | "other"
  summary: string
  gradient: string
  icon: React.ReactNode
}

const PROJECTS: Project[] = [
  {
    id: "proj-bahri",
    title: "Bahri.ma",
    category: "web",
    summary:
      "Multi-vendor maritime marketplace with advanced search and filtering capabilities.",
    gradient: "from-blue-500/20 to-cyan-500/20",
    icon: <Database className="w-10 h-10 text-blue-600" />,
  },
  {
    id: "proj-actizzon",
    title: "Actizzon",
    category: "backend",
    summary:
      "Microservices-focused backend solutions with scalable APIs and system optimization.",
    gradient: "from-emerald-500/20 to-green-500/20",
    icon: <Settings className="w-10 h-10 text-emerald-600" />,
  },
  {
    id: "proj-nemo",
    title: "Nemo Diving Center",
    category: "wordpress",
    summary:
      "WordPress platform with blog, e-commerce, and course reservations with payments.",
    gradient: "from-purple-500/20 to-indigo-500/20",
    icon: <Cloud className="w-10 h-10 text-purple-600" />,
  },
  {
    id: "proj-airbnb",
    title: "Airbnb Clone",
    category: "web",
    summary:
      "Full‑stack rental platform with auth, listings, booking, and responsive UI.",
    gradient: "from-rose-500/20 to-pink-500/20",
    icon: <Code className="w-10 h-10 text-rose-600" />,
  },
  {
    id: "proj-locksmith",
    title: "Locksmith",
    category: "other",
    summary:
      "Secure password manager with encryption, auth, and intuitive JS interface.",
    gradient: "from-amber-500/20 to-orange-500/20",
    icon: <Settings className="w-10 h-10 text-amber-600" />,
  },
]

function ProjectsGrid() {
  const tabs: { key: Project["category"] | "all"; label: string }[] = [
    { key: "all", label: "All" },
    { key: "web", label: "Web" },
    { key: "backend", label: "Backend" },
    { key: "wordpress", label: "WordPress" },
    { key: "other", label: "Other" },
  ]

  return (
    <Tabs defaultValue="all" className="w-full">
      <div className="flex justify-center">
        <TabsList className="bg-foreground/5">
          {tabs.map((t) => (
            <TabsTrigger key={t.key} value={t.key} className="data-[state=active]:text-orange-600">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {tabs.map((t) => {
        const filtered = t.key === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === t.key)
        return (
          <TabsContent key={t.key} value={t.key} className="mt-8">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.2 }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08 } },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </motion.div>
          </TabsContent>
        )
      })}
    </Tabs>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <Card className="group relative overflow-hidden border border-border/60 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
        <CardContent className="p-0">
          <div className={`aspect-video rounded-b-none bg-gradient-to-br ${project.gradient} flex items-center justify-center`}> 
            {project.icon}
          </div>
          <div className="p-5">
            <div className="font-bold text-lg">{project.title}</div>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-3">{project.summary}</p>
          </div>
          {/* Hover overlay title reveal */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="p-4 text-white font-semibold">{project.title}</div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function ContactForm() {
  const [isLoading, setIsLoading] = React.useState(false)

  return (
    <Card className="p-8 hover:shadow-xl transition-shadow">
      <CardContent className="p-0">
        <h3 className="text-2xl font-bold mb-6 text-orange-600">Send Me a Message</h3>
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault()
            setIsLoading(true)
            setTimeout(() => setIsLoading(false), 1500)
          }}
        >
          {/* Floating label inputs */}
          <div className="relative">
            <Input id="name" type="text" placeholder=" " required className="peer w-full" />
            <label
              htmlFor="name"
              className="pointer-events-none absolute left-3 top-2.5 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-xs peer-focus:text-orange-600 bg-background px-1"
            >
              Name *
            </label>
          </div>

          <div className="relative">
            <Input id="email" type="email" placeholder=" " required className="peer w-full" />
            <label
              htmlFor="email"
              className="pointer-events-none absolute left-3 top-2.5 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-xs peer-focus:text-orange-600 bg-background px-1"
            >
              Email *
            </label>
          </div>

          <div className="relative">
            <Textarea id="message" placeholder=" " required className="peer w-full min-h-[120px] resize-none" />
            <label
              htmlFor="message"
              className="pointer-events-none absolute left-3 top-2.5 text-sm text-muted-foreground transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-xs peer-focus:text-orange-600 bg-background px-1"
            >
              Message *
            </label>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isLoading}
            className="group relative w-full overflow-hidden bg-gradient-to-r from-orange-600 to-amber-500 text-white"
          >
            <span className="relative z-[1] inline-flex items-center">
              {isLoading ? (
                <svg className="mr-2 size-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" className="opacity-25" />
                  <path d="M12 2a10 10 0 0 1 10 10" className="opacity-75" />
                </svg>
              ) : null}
              {isLoading ? "Sending..." : "Send Message"}
            </span>
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

function AnimatedInfoButton({
  href,
  icon,
  label,
  sub,
  target,
  rel,
}: {
  href: string
  icon: React.ReactNode
  label: string
  sub: string
  target?: string
  rel?: string
}) {
  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center gap-3 rounded-lg border border-border/60 bg-background p-4 transition-colors hover:bg-foreground/5"
    >
      <span className="grid size-10 place-items-center rounded-md bg-gradient-to-br from-orange-500/15 to-amber-500/15 text-orange-600">
        {icon}
      </span>
      <div className="text-left">
        <div className="font-medium">{label}</div>
        <div className="text-sm text-muted-foreground">{sub}</div>
      </div>
    </motion.a>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section */}
      <section id="home" className="relative pt-24 pb-20 px-4 overflow-hidden">
        {/* Layered angled gradient backgrounds */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -inset-x-10 -top-40 h-[420px] rotate-[-6deg] bg-[linear-gradient(120deg,theme(colors.orange.500/.18),theme(colors.orange.400/.12),transparent_60%)] blur-2xl" />
          <div className="absolute -inset-x-20 top-10 h-[520px] rotate-[4deg] bg-[linear-gradient(45deg,theme(colors.emerald.500/.14),transparent_50%)]" />
          <div className="absolute left-1/2 top-1/3 -translate-x-1/2 size-[680px] rounded-full bg-[radial-gradient(circle_at_center,theme(colors.orange.500/.12),transparent_60%)] blur-3xl" />
        </div>

        {/* Animated blobs */}
        <motion.div
          aria-hidden
          className="absolute right-[-120px] top-[-80px] size-[280px] rounded-full bg-orange-500/20 blur-3xl -z-10"
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute left-[-100px] bottom-[-120px] size-[320px] rounded-full bg-emerald-500/20 blur-3xl -z-10"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 0.1 }}
        />

        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 items-center gap-12">
            {/* Text */}
            <div className="relative flex-1 text-center lg:text-left">
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
                className="mb-6"
              >
                <motion.h1
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="text-4xl md:text-6xl font-bold mb-4 text-balance tracking-tight"
                >
                  Bilal Ajaha —
                  <span className="relative inline-block px-2">
                    <motion.span
                      variants={{ hidden: { opacity: 0, scale: 0.98 }, show: { opacity: 1, scale: 1 } }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
                      className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent"
                    >
                      Software Developer
                    </motion.span>
                    <span className="pointer-events-none absolute inset-x-1 -bottom-1 h-2 bg-gradient-to-r from-orange-500/20 to-amber-400/20 blur-[2px] rounded" />
                  </span>
                </motion.h1>
                <motion.p
                  variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
                  className="text-lg md:text-xl text-muted-foreground mb-4 text-pretty"
                >
                  Building Tomorrow's Digital Solutions Today
                </motion.p>
                <motion.p
                  variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
                  className="text-base md:text-lg text-muted-foreground mb-6 text-pretty"
                >
                  Full‑Stack Developer · 3+ Years · Python · Java · JavaScript · Cloud · DevOps
                </motion.p>
                <motion.p
                  variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: 0.15 }}
                  className="text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 text-pretty"
                >
                  I craft scalable web apps and cloud solutions with modern frameworks, robust backends, and reliable
                  DevOps pipelines.
                </motion.p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.25 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-sm"
                  asChild
                >
                  <a href="#projects">
                    <span className="relative z-[1]">View My Work</span>
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  asChild
                >
                  <a href="#contact">Contact Me</a>
                </Button>
              </motion.div>
              </div>

            {/* Portrait */}
            <div className="flex-shrink-0 order-first lg:order-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
                className="relative"
              >
                <div className="absolute -inset-4 -z-10 rounded-[28px] bg-[conic-gradient(from_120deg,theme(colors.orange.500/.2),theme(colors.emerald.500/.15),transparent_70%)] blur-xl" />
                <Avatar className="w-64 h-64 md:w-80 md:h-80 border-4 border-orange-500/20 shadow-xl">
                <AvatarImage src="/image_profile.png" alt="Bilal Ajaha" />
                  <AvatarFallback className="text-4xl font-bold bg-orange-500/10 text-orange-600">BA</AvatarFallback>
              </Avatar>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects data + grid component */}
      {/* Note: keeping inline for this task, could be extracted later */}

      {/* About Section */}
      <section
        id="about"
        className="relative py-20 px-4 bg-[linear-gradient(120deg,theme(colors.orange.500/.04),transparent_35%),linear-gradient(45deg,theme(colors.emerald.500/.04),transparent_55%)]"
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative inline-block text-3xl md:text-4xl font-bold"
            >
              About Me
              <motion.span
                aria-hidden
                className="absolute left-1/2 -bottom-2 h-[3px] w-0 -translate-x-1/2 rounded bg-gradient-to-r from-orange-500 to-amber-400"
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: 0.1 }}
              />
            </motion.h2>
          </div>

          <Card className="p-0 overflow-hidden border border-border/60 shadow-sm">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2 gap-0 items-stretch">
                {/* Image with hover tilt */}
                <div className="relative isolate overflow-hidden">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full grid place-items-center py-10 lg:py-0"
                  >
                    <div
                      className="group perspective-1000"
                      onMouseMove={(e) => {
                        const card = e.currentTarget as HTMLDivElement
                        const rect = card.getBoundingClientRect()
                        const x = e.clientX - rect.left
                        const y = e.clientY - rect.top
                        const centerX = rect.width / 2
                        const centerY = rect.height / 2
                        const rotateX = ((y - centerY) / centerY) * -6
                        const rotateY = ((x - centerX) / centerX) * 6
                        card.style.setProperty("--rx", `${rotateX}deg`)
                        card.style.setProperty("--ry", `${rotateY}deg`)
                      }}
                      onMouseLeave={(e) => {
                        const card = e.currentTarget as HTMLDivElement
                        card.style.setProperty("--rx", `0deg`)
                        card.style.setProperty("--ry", `0deg`)
                      }}
                    >
                      <div className="relative [transform:rotateX(var(--rx,_0))_rotateY(var(--ry,_0))] transition-transform duration-200 will-change-transform">
                        <div className="relative w-[22rem] h-[22rem] md:w-[26rem] md:h-[26rem] rounded-2xl overflow-hidden border-4 border-orange-500/20 shadow-xl">
                          <img
                            src="/office_image.png"
                            alt="Bilal Ajaha - Software Developer"
                            className="w-full h-full object-cover"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_40%)]" />
                        </div>
                        <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[28px] bg-[conic-gradient(from_140deg,theme(colors.orange.500/.16),theme(colors.emerald.500/.12),transparent_70%)] blur-xl" />
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Text column */}
                <div className="relative p-8 md:p-12">
                  <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.35 }}
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
                    className="space-y-6"
                  >
                    <motion.p
                      variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="text-lg text-muted-foreground leading-relaxed text-pretty"
                    >
                    Software Developer with 3+ years of experience building scalable applications, skilled in backend
                    (Python, Java, PHP, Django, Spring Boot, Laravel) and frontend (React, Next.js). Experienced in
                    RESTful APIs, microservices, Docker, Kubernetes, AWS, and application security.
                    </motion.p>

                    <motion.p
                      variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
                      className="text-muted-foreground leading-relaxed text-pretty"
                    >
                    My journey in software development has been driven by a passion for creating efficient, scalable
                    solutions that solve real-world problems. I thrive in collaborative environments and enjoy the
                    challenge of learning new technologies to deliver exceptional results.
                    </motion.p>

                    <motion.div
                      variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
                      className="pt-2"
                    >
                      <Button size="lg" className="group relative overflow-hidden bg-gradient-to-r from-orange-600 to-amber-500 text-white">
                        <span className="relative z-[1]">Download CV</span>
                        <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </Button>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills Cards - keeping the existing ones below */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0 text-center">
                <div className="flex flex-col items-center text-center">
                  <Code className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Frontend Development</h3>
                  <p className="text-sm text-muted-foreground">
                    Modern React, TypeScript, and responsive design with attention to user experience
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0 text-center">
                <div className="flex flex-col items-center text-center">
                  <Database className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Backend Systems</h3>
                  <p className="text-sm text-muted-foreground">
                    Scalable APIs, database design, and server-side architecture using Python and Java
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0 text-center">
                <div className="flex flex-col items-center text-center">
                  <Cloud className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Cloud & DevOps</h3>
                  <p className="text-sm text-muted-foreground">
                    AWS, Docker, CI/CD pipelines, and infrastructure automation for reliable deployments
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-bold"
            >
              Work Experience
            </motion.h2>
          </div>

          <div className="relative">
            {/* Gradient connector line */}
            <div className="pointer-events-none absolute left-8 top-0 bottom-0 w-[3px] rounded-full bg-[linear-gradient(180deg,theme(colors.orange.500/.45),theme(colors.emerald.500/.25))] md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-10">
              {[
                {
                  id: "exp-actizzon",
                  org: "Actizzon",
                  role: "Backend Engineer",
                  loc: "Remote",
                  date: "Feb 2025 – Present",
                  side: "left",
                  points: [
                    "Developing scalable backend services using modern frameworks",
                    "Implementing microservices architecture for improved reliability",
                    "Optimizing database performance and API response times",
                  ],
                },
                {
                  id: "exp-bahri",
                  org: "Bahri.ma",
                  role: "Full-Stack Developer",
                  loc: "Morocco",
                  date: "Sep 2024 – Feb 2025",
                  side: "right",
                  points: [
                    "Built responsive web apps using React and Next.js",
                    "Developed RESTful APIs with Django and integrated payments",
                    "Implemented pixel-perfect UI with design team",
                  ],
                },
                {
                  id: "exp-nemo",
                  org: "Nemo Diving Center",
                  role: "WordPress Developer",
                  loc: "Egypt",
                  date: "Jun 2023 – Sep 2024",
                  side: "left",
                  points: [
                    "Developed custom WordPress themes and plugins",
                    "Implemented booking with payment and notifications",
                    "Improved SEO and performance",
                  ],
                },
                {
                  id: "exp-tayssir",
                  org: "Tayssir Visa",
                  role: "Full-Stack Developer Intern",
                  loc: "Morocco",
                  date: "May 2022 – Jul 2022",
                  side: "right",
                  points: [
                    "Assisted in visa application management system",
                    "Built responsive frontend components",
                    "Learned database and backend API development",
                  ],
                },
              ].map((job, idx, arr) => (
                <TimelineItem key={job.id} job={job} index={idx} total={arr.length} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section id="education" className="relative py-20 px-4">
        <div className="pointer-events-none absolute inset-0 -z-10 [background:linear-gradient(120deg,theme(colors.orange.500/.04),transparent_40%),linear-gradient(45deg,theme(colors.emerald.500/.04),transparent_60%)]" />
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-bold"
            >
              Education & Certifications
            </motion.h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education Column */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <motion.div initial={{ scale: 0.8, rotate: -8, opacity: 0 }} whileInView={{ scale: 1, rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, ease: "easeOut" }}>
                  <GraduationCap className="w-8 h-8 text-orange-600" />
                </motion.div>
                <h3 className="text-2xl font-bold text-orange-600">Education</h3>
              </div>

              <div className="space-y-6">
                {[
                  {
                    degree: "BSc. Management",
                    school: "Abdelmalek Essaâdi University",
                    period: "2020–2023",
                    desc:
                      "Comprehensive business education focusing on strategy, operations, and leadership principles.",
                  },
                  {
                    degree: "Associate Degree – Full-Stack Developer",
                    school: "OFPPT",
                    period: "2023–2025",
                    desc:
                      "Specialized training in modern full‑stack development, databases, and deployment practices.",
                  },
                ].map((edu) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="relative rounded-xl bg-card p-[1px]"
                  >
                    <div className="rounded-[inherit] p-6 bg-background">
                      <div className="absolute inset-0 -z-10 rounded-[inherit] bg-[conic-gradient(from_140deg,theme(colors.orange.500/.22),theme(colors.emerald.500/.18),transparent_70%)] blur-[18px] opacity-40" />
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-bold text-lg text-foreground">{edu.degree}</h4>
                          <p className="text-muted-foreground">{edu.school}</p>
                        </div>
                        <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">{edu.period}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{edu.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications Column */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <motion.div initial={{ scale: 0.8, rotate: -8, opacity: 0 }} whileInView={{ scale: 1, rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}>
                  <Award className="w-8 h-8 text-orange-600" />
                </motion.div>
                <h3 className="text-2xl font-bold text-orange-600">Certifications</h3>
              </div>

              <div className="space-y-6">
                {[
                  {
                    org: "ALX",
                    items: [
                      { name: "Software Engineering", duration: "13 months" },
                      { name: "AI for Developers", duration: "1 month" },
                    ],
                  },
                  {
                    org: "AWS",
                    items: [
                      { name: "AI Practitioner" },
                      { name: "Cloud Computing" },
                    ],
                  },
                  {
                    org: "CISCO",
                    items: [
                      { name: "Python Essentials 1", duration: "1 month" },
                      { name: "Python Essentials 2", duration: "1 month" },
                    ],
                  },
                  {
                    org: "FreeCodeCamp",
                    items: [
                      { name: "Scientific Computing with Python" },
                      { name: "JavaScript Algorithms and Data Structures" },
                    ],
                  },
                ].map((cert) => (
                  <motion.div
                    key={cert.org}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="relative rounded-xl bg-card p-[1px]"
                  >
                    <div className="rounded-[inherit] p-6 bg-background">
                      <div className="absolute inset-0 -z-10 rounded-[inherit] bg-[conic-gradient(from_20deg,theme(colors.emerald.500/.22),theme(colors.orange.500/.18),transparent_70%)] blur-[18px] opacity-40" />
                      <div className="flex items-start gap-3 mb-3">
                        <div className="font-bold text-lg text-foreground">{cert.org}</div>
                      </div>
                      <div className="space-y-2">
                        {cert.items.map((it) => (
                          <div key={it.name} className="flex justify-between items-center">
                            <span className="text-sm font-medium">{it.name}</span>
                            {it.duration ? (
                              <span className="text-xs text-muted-foreground">{it.duration}</span>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-bold"
            >
              Technical Skills
            </motion.h2>
                  </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Category: Programming */}
            <SkillCategory
              title="Programming"
              icon={<Code className="w-6 h-6" />}
              gradient="bg-[linear-gradient(45deg,theme(colors.orange.500/.08),transparent_60%)]"
              items={[
                { name: "Python", level: 90, desc: "Scripting, APIs, data workflows" },
                { name: "Java", level: 80, desc: "Spring, services, OOP" },
                { name: "TypeScript", level: 85, desc: "Typed React/Node apps" },
                { name: "JavaScript", level: 90, desc: "Frontend UX, tooling" },
                { name: "PHP", level: 70, desc: "APIs, WordPress plugins" },
              ]}
            />

            {/* Category: Frameworks */}
            <SkillCategory
              title="Frameworks"
              icon={<Settings className="w-6 h-6" />}
              gradient="bg-[linear-gradient(120deg,theme(colors.emerald.500/.08),transparent_60%)]"
              items={[
                { name: "React", level: 90, desc: "SPA, hooks, performance" },
                { name: "Next.js", level: 85, desc: "SSR/SSG, App Router" },
                { name: "Django", level: 75, desc: "APIs, ORM, admin" },
                { name: "Laravel", level: 70, desc: "REST, auth" },
                { name: "Spring Boot", level: 65, desc: "Microservices" },
              ]}
            />

            {/* Category: Databases */}
            <SkillCategory
              title="Databases"
              icon={<Database className="w-6 h-6" />}
              gradient="bg-[linear-gradient(60deg,theme(colors.indigo.500/.08),transparent_60%)]"
              items={[
                { name: "PostgreSQL", level: 80, desc: "Schema design, tuning" },
                { name: "MySQL", level: 75, desc: "Relational data models" },
                { name: "MongoDB", level: 70, desc: "Document stores" },
              ]}
            />

            {/* Category: DevOps & Cloud */}
            <SkillCategory
              title="DevOps & Cloud"
              icon={<Cloud className="w-6 h-6" />}
              gradient="bg-[linear-gradient(135deg,theme(colors.cyan.500/.08),transparent_60%)]"
              items={[
                { name: "Docker", level: 85, desc: "Containers, images" },
                { name: "Kubernetes", level: 60, desc: "Workloads, services" },
                { name: "AWS", level: 65, desc: "S3, EC2, IAM" },
              ]}
            />

            {/* Category: Other */}
            <SkillCategory
              title="Other"
              icon={<ExternalLink className="w-6 h-6" />}
              gradient="bg-[linear-gradient(30deg,theme(colors.rose.500/.08),transparent_60%)]"
              items={[
                { name: "REST APIs", level: 90, desc: "Design, versioning" },
                { name: "GraphQL", level: 55, desc: "Schemas, resolvers" },
                { name: "OAuth2", level: 70, desc: "Auth flows" },
                { name: "JWT", level: 75, desc: "Sessions, security" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-20 px-4">
        {/* Animated diagonal gradient background */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background:linear-gradient(120deg,theme(colors.orange.500/.06),transparent_40%),linear-gradient(45deg,theme(colors.emerald.500/.05),transparent_60%)]"
          initial={{ backgroundPosition: "0% 0%" }}
          animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <div className="container mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-bold"
            >
              Featured Projects
            </motion.h2>
                </div>

          <ProjectsGrid />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 px-4 overflow-hidden">
        {/* Animated background */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background:linear-gradient(120deg,theme(colors.orange.500/.06),transparent_40%),linear-gradient(45deg,theme(colors.emerald.500/.05),transparent_60%)]"
          initial={{ backgroundPosition: "0% 0%" }}
          animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl md:text-4xl font-bold"
            >
              Get In Touch
            </motion.h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Contact Form with floating labels */}
            <div>
              <ContactForm />
            </div>

            {/* Right Column - Contact Info & Socials */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-orange-600">Contact Information</h3>
                <div className="space-y-4">
                  <AnimatedInfoButton href="mailto:bilal.ajaha@example.com" icon={<Mail className="w-5 h-5" />} label="Email" sub="bilal.ajaha@example.com" />
                  <AnimatedInfoButton href="tel:+212123456789" icon={<Phone className="w-5 h-5" />} label="Phone" sub="+212 123 456 789" />
                  <AnimatedInfoButton href="https://linkedin.com/in/bilal-ajaha" icon={<Linkedin className="w-5 h-5" />} label="LinkedIn" sub="linkedin.com/in/bilal-ajaha" target="_blank" rel="noopener noreferrer" />
                </div>
              </div>

              {/* Map Placeholder */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-orange-600">Location</h3>
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="h-64 bg-gradient-to-br from-orange-500/10 to-amber-500/10 flex items-center justify-center border-2 border-dashed border-orange-500/20 rounded-lg">
                      <div className="text-center">
                        <MapPin className="w-12 h-12 text-orange-600 mx-auto mb-3" />
                        <div className="font-semibold text-lg text-orange-600">Map</div>
                        <div className="text-muted-foreground">Tétouan, Morocco</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-muted-foreground">© 2025 Bilal Ajaha</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
