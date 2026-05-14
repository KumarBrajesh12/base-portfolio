'use client';

import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code,
  Database,
  Cloud,
  Terminal,
  ExternalLink,
  Download,
  ArrowRight,
  ShieldCheck,
  Lock,
  Globe,
  Cpu,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import { PORTFOLIO_INFO } from '@/lib/info';
import {
  PORTFOLIO_ABOUT,
  PORTFOLIO_CASE_STUDY,
  PORTFOLIO_EXPERIENCE,
  PORTFOLIO_HERO,
  PORTFOLIO_HIGHLIGHTS,
  PORTFOLIO_PRINCIPLES,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_TECH_CATEGORIES,
  type PortfolioProject,
} from '@/lib/portfolio-content';

export default function PortfolioPage() {
  const router = useRouter();

  const handleGoInside = () => {
    const isAuthenticated =
      typeof document !== 'undefined' &&
      document.cookie.split('; ').find((row) => row.startsWith('brajesh_auth=true'));

    if (isAuthenticated) router.push('/');
    else router.push('/login');
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen selection:bg-purple-500/30 font-sans overflow-x-hidden">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/5 py-4 px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-purple-500/20">
            {PORTFOLIO_INFO.name.charAt(0)}
          </div>
          <span className="font-bold tracking-tight text-white/90">{PORTFOLIO_INFO.name}</span>
        </div>

        <button
          type="button"
          onClick={handleGoInside}
          className="group flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all active:scale-95 text-sm"
        >
          Open app
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </nav>

      <section className="relative pt-40 pb-20 px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-purple-400 mb-6 inline-block">
            {PORTFOLIO_HERO.role}
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter">
            {PORTFOLIO_HERO.headlineLines[0]} <br />
            {PORTFOLIO_HERO.headlineLines[1]}{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400">
              {PORTFOLIO_HERO.gradientPhrase}
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
            {PORTFOLIO_HERO.summary}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="#projects" className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-colors">
              Selected work
            </a>
            <a
              href={PORTFOLIO_INFO.resumePath}
              download
              className="bg-white/5 border border-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-colors inline-flex items-center gap-2"
            >
              <Download size={20} aria-hidden />
              Resume (PDF)
            </a>
            <a
              href={`mailto:${PORTFOLIO_INFO.email}`}
              className="bg-black border border-purple-500/50 text-purple-400 px-8 py-4 rounded-2xl font-bold hover:bg-purple-500/10 transition-colors"
            >
              Email
            </a>
          </div>
        </motion.div>
      </section>

      <section className="py-24 px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-8 flex items-center gap-4">
              <span className="w-8 h-1 bg-purple-500 shrink-0" />
              Profile
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              {PORTFOLIO_ABOUT.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {PORTFOLIO_ABOUT.strengths.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10 text-sm font-medium text-gray-200"
                  >
                    <ShieldCheck className="text-emerald-400 shrink-0 mt-0.5" size={18} aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="bg-gradient-to-tr from-white/5 to-transparent p-10 sm:p-12 rounded-[3rem] border border-white/10">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-6">At a glance</p>
            <div className="grid grid-cols-2 gap-8">
              {PORTFOLIO_HIGHLIGHTS.map((h) => (
                <div key={h.label}>
                  <div className="text-3xl sm:text-4xl font-black mb-2 text-white">{h.value}</div>
                  <div className="text-[11px] text-gray-500 uppercase font-bold leading-snug">{h.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-gray-600 leading-relaxed">
              Experience figure reflects 3.5+ years in production roles; public demos only where a customer-facing link exists.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 max-w-7xl mx-auto border-t border-white/5">
        <h2 className="text-2xl font-bold mb-8 text-center sm:text-left">How I work</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PORTFOLIO_PRINCIPLES.map((p) => (
            <div key={p.title} className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-6">
              <h3 className="font-bold text-white mb-2">{p.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-32 bg-gradient-to-b from-[#050505] to-[#0a0a0a] px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">Technical depth</h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Stack areas I use regularly in production</p>
          </div>
          <TechExplorer />
        </div>
      </section>

      <section id="projects" className="py-32 px-8 max-w-7xl mx-auto border-t border-white/5">
        <h2 className="text-4xl sm:text-5xl font-black mb-4 tracking-tighter">Selected work</h2>
        <p className="text-gray-500 max-w-2xl mb-16 text-sm leading-relaxed">
          Problem framing, technical ownership, and outcomes—aligned with the same projects summarized on my resume.
        </p>
        <div className="grid md:grid-cols-2 gap-12">
          {PORTFOLIO_PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section className="py-32 bg-[#0a0a0a] px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-3xl sm:text-4xl font-black mb-16">Experience</h2>
            <div className="relative border-l border-white/10 pl-10 space-y-20">
              {PORTFOLIO_EXPERIENCE.map((job) => (
                <article key={job.company + job.period} className="relative">
                  <div className="absolute -left-[45px] top-1.5 w-6 h-6 bg-purple-600 rounded-full border-4 border-[#0a0a0a]" aria-hidden />
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                    <h3 className="text-xl sm:text-2xl font-black">{job.title}</h3>
                    <span className="text-purple-400 font-bold bg-purple-400/10 px-4 py-1 rounded-full text-xs shrink-0 w-fit">
                      {job.period}
                    </span>
                  </div>
                  <div className="text-base text-white/70 mb-1">{job.company}</div>
                  <div className="text-sm text-gray-500 mb-6">{job.location}</div>
                  <ul className="text-gray-400 space-y-3 text-sm leading-relaxed list-none">
                    {job.highlights.map((line) => (
                      <li key={line} className="pl-0 flex gap-2">
                        <span className="text-purple-500/80 shrink-0" aria-hidden>
                          ·
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <aside className="bg-gradient-to-br from-indigo-900/30 to-black p-10 rounded-[3rem] border border-white/10 h-fit lg:sticky lg:top-28">
            <h3 className="text-xl font-black mb-6">Case study snapshot</h3>
            <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-6">{PORTFOLIO_CASE_STUDY.title}</p>
            <div className="space-y-5">
              <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                <div className="text-[10px] text-indigo-400 uppercase font-black mb-2">Challenge</div>
                <p className="text-sm text-gray-400 leading-relaxed">{PORTFOLIO_CASE_STUDY.challenge}</p>
              </div>
              <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                <div className="text-[10px] text-emerald-400 uppercase font-black mb-2">Approach</div>
                <p className="text-sm text-gray-400 leading-relaxed">{PORTFOLIO_CASE_STUDY.approach}</p>
              </div>
              <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                <div className="text-[10px] text-purple-400 uppercase font-black mb-2">Outcome</div>
                <p className="text-sm text-gray-400 leading-relaxed">{PORTFOLIO_CASE_STUDY.outcome}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <footer className="py-32 bg-black border-t border-white/5 px-8 text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div>
            <h2 className="text-4xl sm:text-5xl font-black mb-4">Let&apos;s talk</h2>
            <p className="text-gray-500 text-sm max-w-md mb-8">
              3.5+ years · full-stack (React / Next.js + Node.js) · AWS · monitoring, metrics, and alerting. Open to teams that value clear
              ownership and operability.
            </p>
            <div className="flex justify-center md:justify-start gap-6">
              <SocialIcon icon={<LinkedinIcon />} href={PORTFOLIO_INFO.linkedin} label="LinkedIn" />
              <SocialIcon icon={<GithubIcon />} href={PORTFOLIO_INFO.github} label="GitHub" />
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end gap-3">
            <a href={`mailto:${PORTFOLIO_INFO.email}`} className="text-xl sm:text-2xl font-black text-purple-400 hover:text-purple-300">
              {PORTFOLIO_INFO.email}
            </a>
            <a
              href={PORTFOLIO_INFO.resumePath}
              download
              className="text-sm text-gray-500 hover:text-gray-300 underline underline-offset-4"
            >
              Download resume PDF
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-gray-600 text-[10px] font-black uppercase tracking-widest flex flex-col sm:flex-row justify-between gap-4">
          <span>&copy; {new Date().getFullYear()} {PORTFOLIO_INFO.name}</span>
          <span>India · Remote / global teams</span>
        </div>
      </footer>
    </div>
  );
}

const TAB_ICONS: Record<string, ReactNode> = {
  Languages: <Code size={18} />,
  Frontend: <Globe size={18} />,
  Backend: <Terminal size={18} />,
  Data: <Database size={18} />,
  'Cloud & DevOps': <Cloud size={18} />,
  Observability: <Cpu size={18} />,
  Security: <Lock size={18} />,
  Quality: <ShieldCheck size={18} />,
};

function TechExplorer() {
  const [activeTab, setActiveTab] = useState(PORTFOLIO_TECH_CATEGORIES[0].id);

  return (
    <div className="bg-[#0f0f0f] border border-white/5 rounded-[3rem] p-8 md:p-12">
      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
        {PORTFOLIO_TECH_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveTab(c.id)}
            className={`px-5 sm:px-8 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all inline-flex items-center gap-2 ${
              activeTab === c.id ? 'bg-white text-black scale-[1.02]' : 'bg-white/5 text-gray-500 hover:text-white'
            }`}
          >
            {TAB_ICONS[c.id]} {c.id}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6"
        >
          {PORTFOLIO_TECH_CATEGORIES.find((c) => c.id === activeTab)?.skills.map((s) => (
            <div
              key={s}
              className="bg-black/40 border border-white/5 p-5 md:p-6 rounded-2xl text-center group hover:border-purple-500/50 transition-all"
            >
              <div className="text-gray-400 text-sm font-bold group-hover:text-white transition-colors">{s}</div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({ project }: { project: PortfolioProject }) {
  const inner = (
    <>
      <div className="flex justify-between items-start mb-6 gap-4">
        <div>
          <h3 className="text-2xl sm:text-3xl font-black mb-3 group-hover:text-purple-400 transition-colors">{project.name}</h3>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="text-[9px] font-black uppercase text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full">
                {t}
              </span>
            ))}
          </div>
        </div>
        {project.href ? (
          <ExternalLink size={22} className="text-gray-600 group-hover:text-white transition-colors shrink-0" aria-hidden />
        ) : null}
      </div>
      <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.context}</p>
      <ul className="text-gray-500 text-sm space-y-2 mb-6 list-disc pl-4 marker:text-purple-500/60">
        {project.contribution.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p className="text-xs font-semibold text-emerald-400/90 leading-relaxed border-t border-white/5 pt-6">
        Outcome: {project.outcome}
      </p>
      <div className="mt-8 pt-6 border-t border-white/5">
        {project.href ? (
          <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
            Live site:{' '}
            <span className="text-purple-400 normal-case font-semibold tracking-normal break-all">{project.href}</span>
          </p>
        ) : (
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Public link: not available</p>
        )}
      </div>
    </>
  );

  const className =
    'bg-[#0d0d0d] rounded-[2.5rem] border border-white/5 p-8 sm:p-10 md:p-12 hover:border-purple-500/30 transition-all group block text-left';

  if (project.href) {
    return (
      <a href={project.href} target="_blank" rel="noopener noreferrer" className={className}>
        {inner}
      </a>
    );
  }
  return <div className={className}>{inner}</div>;
}

function SocialIcon({ icon, href, label }: { icon: ReactNode; href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-gray-500 hover:bg-white hover:text-black transition-all transform hover:-translate-y-1"
    >
      {icon}
    </a>
  );
}

function GithubIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
