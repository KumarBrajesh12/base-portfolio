'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code, Database, Cloud, Terminal,
  ExternalLink, Mail,
  Download, Briefcase, Award, ArrowRight,
  ShieldCheck, Lock, Play, ChevronRight,
  Globe, Server, Cpu, Layers, Brain
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { PORTFOLIO_INFO } from '@/lib/info';

export default function PortfolioPage() {
  const router = useRouter();

  const handleGoInside = () => {
    // Check if user is already authenticated
    const isAuthenticated = typeof document !== 'undefined' && document.cookie.split('; ').find(row => row.startsWith('brajesh_auth=true'));

    if (isAuthenticated) {
      router.push('/');
    } else {
      router.push('/login');
    }
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen selection:bg-purple-500/30 font-sans overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/5 py-4 px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-purple-500/20">
            {PORTFOLIO_INFO.name.charAt(0)}
          </div>
          <span className="font-bold tracking-tight text-white/90">{PORTFOLIO_INFO.name}</span>
        </div>

        <button
          onClick={handleGoInside}
          className="group flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all active:scale-95 text-sm"
        >
          Go Inside
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-40 left-1/2 -translate-x-full w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-purple-400 mb-6 inline-block">
            Full Stack MERN Developer
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter">
            Building Scalable <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400">
              High-Performance
            </span> Apps
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
            I design and build production-ready web applications using MERN stack, cloud infrastructure, and modern DevOps practices. I specialize in scalable architectures and performance optimization.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="#projects" className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-colors">
              View Projects
            </a>
            <a
              href={PORTFOLIO_INFO.resumePath}
              download
              className="bg-white/5 border border-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-colors flex items-center gap-2"
            >
              <Download size={20} />
              Download Resume
            </a>
            <a href={`mailto:${PORTFOLIO_INFO.email}`} className="bg-black border border-purple-500/50 text-purple-400 px-8 py-4 rounded-2xl font-bold hover:bg-purple-500/10 transition-colors">
              Contact Me
            </a>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8 flex items-center gap-4">
              <span className="w-8 h-1 bg-purple-500" />
              👨‍💻 About Me
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                I’m a Full Stack MERN Developer with 3+ years of experience building scalable, cloud-native applications used by thousands of users.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Clean, Maintainable Code",
                  "Backend Architectures",
                  "Performance Tuning",
                  "Production Systems"
                ].map(item => (
                  <div key={item} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                    <ShieldCheck className="text-emerald-400" size={20} />
                    <span className="text-sm font-medium text-gray-200">{item}</span>
                  </div>
                ))}
              </div>
              <p>
                I’ve delivered 10+ production applications, improved system performance by up to 40%, and built systems handling 50K+ daily API requests.
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-tr from-white/5 to-transparent p-12 rounded-[3rem] border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full" />
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-5xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">10+</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">3yr</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Exp</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">50K+</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Requests</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">40%</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Boost</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-gradient-to-b from-[#050505] to-[#0a0a0a] px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">🛠️ Technical Arsenal</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <SkillCard
              title="Frontend"
              icon={< Globe className="text-blue-400" />}
              skills={['React.js', 'Next.js', 'Redux', 'Tailwind', 'PWA']}
            />
            <SkillCard
              title="Backend"
              icon={< Terminal className="text-emerald-400" />}
              skills={['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'WebSockets']}
            />
            <SkillCard
              title="Infrastructure"
              icon={< Cloud className="text-orange-400" />}
              skills={['AWS (EC2/S3/ECS)', 'Docker', 'CI/CD', 'MySQL/Redis']}
            />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 flex justify-between items-end">
          🔥 Featured Projects
          <span className="text-sm text-purple-400 font-medium">SCALABLE SOLUTIONS</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </section>

      {/* Experience & Case Study */}
      <section className="py-24 bg-[#0a0a0a] px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
              <Briefcase className="text-purple-500" />
              Professional Experience
            </h2>
            <div className="space-y-12 relative before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-white/10 pl-8">
              <div className="relative">
                <div className="absolute -left-[37px] top-1 w-4 h-4 bg-purple-500 rounded-full border-4 border-black ring-4 ring-purple-500/20" />
                <h3 className="text-2xl font-bold">Software Engineer — Full Stack</h3>
                <div className="text-purple-400 font-medium mb-4">BestPeers Infosystem | Feb 2023 – Present</div>
                <ul className="text-gray-400 space-y-3 list-disc list-outside">
                  <li>Built and deployed 10+ production applications</li>
                  <li>Designed APIs handling 50K+ requests/day with 40% speed boost</li>
                  <li>Reduced deployment cycle from 2h to 15m via CI/CD</li>
                  <li>Implemented Docker + AWS strategy for 60% faster scaling</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 p-8 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Brain className="text-indigo-400" />
              Case Study
            </h3>
            <p className="text-gray-300 font-bold mb-4">High-Traffic Scalability</p>
            <div className="space-y-4">
              <div className="bg-black/40 p-4 rounded-xl">
                <div className="text-xs text-indigo-400 uppercase font-black mb-1">Challenge</div>
                <div className="text-sm text-gray-400">Handling 50K+ daily reqs with sub-second latency.</div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl">
                <div className="text-xs text-emerald-400 uppercase font-black mb-1">Solution</div>
                <div className="text-sm text-gray-400">Redis caching, DB indexing, and AWS ECS/Fargate orchestration.</div>
              </div>
              <div className="bg-black/40 p-4 rounded-xl">
                <div className="text-xs text-orange-400 uppercase font-black mb-1">Result</div>
                <div className="text-sm text-gray-400">99.9% uptime, 45% reduced DB load.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-black px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
              Let&apos;s build something <br />extraordinary.
            </h2>
            <div className="flex gap-4 mt-8">
              <SocialIcon icon={<LinkedinIcon />} href={PORTFOLIO_INFO.linkedin} />
              <SocialIcon icon={<GithubIcon />} href={PORTFOLIO_INFO.github} />
              <SocialIcon icon={<Mail />} href={`mailto:${PORTFOLIO_INFO.email}`} />
            </div>
          </div>
          <div className="text-right">
            <div className="text-gray-500 text-sm uppercase tracking-widest font-black mb-2">Available for projects</div>
            <div className="text-white font-bold text-xl">{PORTFOLIO_INFO.email}</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex justify-between text-gray-600 text-xs">
          <span>&copy; 2026 {PORTFOLIO_INFO.name}</span>
          <span>Designed for impact.</span>
        </div>
      </footer>

    </div>
  );
}

function SkillCard({ title, icon, skills }: { title: string, icon: React.ReactNode, skills: string[] }) {
  return (
    <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-white/20 transition-all group">
      <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map(s => (
          <span key={s} className="px-3 py-1 bg-black rounded-lg text-xs font-semibold text-gray-400 border border-white/5">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  return (
    <div className="group relative bg-[#0d0d0d] rounded-[2.5rem] border border-white/5 overflow-hidden hover:border-purple-500/30 transition-all">
      <div className="p-8 md:p-12">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-3xl font-bold mb-3">{project.name}</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t: string) => (
                <span key={t} className="text-[10px] font-black uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-gray-500 group-hover:text-purple-400 transition-colors">
            <ExternalLink size={24} />
          </div>
        </div>

        <div className="space-y-6 mb-8">
          <div>
            <div className="text-xs font-black text-gray-600 uppercase tracking-widest mb-2">Problem</div>
            <p className="text-gray-400 text-sm leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <div className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-2">Impact</div>
            <p className="text-gray-200 text-sm font-medium">{project.achievement}</p>
          </div>
        </div>

        <button className="flex items-center gap-2 text-white font-bold group-hover:gap-4 transition-all">
          View Case Study <ChevronRight size={18} className="text-purple-500" />
        </button>
      </div>
    </div>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <a
      href={href}
      className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:scale-110 transition-all shadow-sm"
    >
      {icon}
    </a>
  );
}

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
);

const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
);

const PROJECTS = [
  {
    name: 'Pony UP POS',
    tech: ['Node.js', 'MongoDB', 'Redis', 'Docker', 'AWS'],
    problem: 'Retail businesses needed a fast, reliable POS system with real-time inventory.',
    achievement: 'Reduced transaction time by 45% using Redis caching and AWS ECS.'
  },
  {
    name: 'Hello Backpack',
    tech: ['Next.js', 'TypeScript', 'WebSockets', 'AWS S3'],
    problem: 'Healthcare lacked real-time communication and seamless patient experience.',
    achievement: 'Built AI-powered healthcare platform with 95+ Lighthouse score.'
  },
  {
    name: 'Truckpedia',
    tech: ['Node.js', 'MySQL', 'Redis', 'Microservices'],
    problem: 'Logistics needed real-time tracking and optimized shipment management.',
    achievement: 'Reduced query time by 60% through advanced DB indexing.'
  },
  {
    name: 'Makua Fintech',
    tech: ['Next.js', 'Redux', 'Stripe', 'React Query'],
    problem: 'Transparent and secure donation system for non-profits.',
    achievement: 'Handling $1M+ monthly transactions with PCI compliance.'
  }
];
