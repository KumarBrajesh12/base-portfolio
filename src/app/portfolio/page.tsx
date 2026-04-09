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
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-purple-400 mb-6 inline-block">
            Senior Software Engineer
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter">
            Building Scalable <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400">
              High-Performance
            </span> Apps
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
            I design and architect production-grade distributed systems using the MERN stack, robust cloud infrastructure, and advanced DevOps practices for high availability and low latency.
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
                I’m a Senior Software Engineer specializing in backend architecture, system design, and building scalable, cloud-native enterprise applications.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Enterprise-Grade Architectures",
                  "Distributed Systems & Scalability",
                  "Performance & Cost Optimization",
                  "Modern DevOps & CI/CD"
                ].map(item => (
                  <div key={item} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                    <ShieldCheck className="text-emerald-400" size={20} />
                    <span className="text-sm font-medium text-gray-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-tr from-white/5 to-transparent p-12 rounded-[3rem] border border-white/10 relative overflow-hidden group text-center">
            <div className="grid grid-cols-2 gap-8">
              <div><div className="text-5xl font-black mb-2">10+</div><div className="text-xs text-gray-500 uppercase font-bold">Projects</div></div>
              <div><div className="text-5xl font-black mb-2">5+yr</div><div className="text-xs text-gray-500 uppercase font-bold">Exp</div></div>
              <div><div className="text-5xl font-black mb-2">50K+</div><div className="text-xs text-gray-500 uppercase font-bold">Reqs/Day</div></div>
              <div><div className="text-5xl font-black mb-2">40%</div><div className="text-xs text-gray-500 uppercase font-bold">Speed Boost</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Explorer */}
      <section className="py-32 bg-gradient-to-b from-[#050505] to-[#0a0a0a] px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">🛠️ Technical Arsenal</h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">Click a category to explore my expertise</p>
          </div>
          <TechExplorer />
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 px-8 max-w-7xl mx-auto border-t border-white/5">
        <h2 className="text-5xl font-black mb-16 tracking-tighter">🔥 Featured Work</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </section>

      {/* Experience & Case Study */}
      <section className="py-32 bg-[#0a0a0a] px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-black mb-16">Professional Journey</h2>
            <div className="relative border-l border-white/10 pl-10 space-y-16">
              <div className="relative">
                <div className="absolute -left-[45px] top-1.5 w-6 h-6 bg-purple-600 rounded-full border-4 border-[#0a0a0a]" />
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <h3 className="text-2xl font-black">Senior Software Engineer</h3>
                  <span className="text-purple-400 font-bold bg-purple-400/10 px-4 py-1 rounded-full text-xs">Jan 2021 – Present</span>
                </div>
                <div className="text-lg text-white/60 mb-6 underline decoration-purple-500/30">BestPeers Infosystem</div>
                <ul className="text-gray-400 space-y-4 text-sm leading-relaxed">
                  <li>• Architected and developed scalable, high-throughput microservices using Node.js, AWS, and Docker.</li>
                  <li>• Optimized critical APIs handling millions of requests per month, achieving a 40% latency reduction.</li>
                  <li>• Spearheaded infrastructure modernization by implementing extensive CI/CD pipelines and advanced observability patterns.</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-900/30 to-black p-10 rounded-[3rem] border border-white/10">
            <h3 className="text-2xl font-black mb-8">Case Study</h3>
            <div className="space-y-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <div className="text-[10px] text-indigo-400 uppercase font-black mb-2">Challenge</div>
                <p className="text-sm text-gray-400">Scale POS system to handle thousands of concurrent users.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                <div className="text-[10px] text-emerald-400 uppercase font-black mb-2">Solution</div>
                <p className="text-sm text-gray-400">Redis caching and AWS Fargate auto-scaling.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 bg-black border-t border-white/5 px-8 text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div>
            <h2 className="text-5xl font-black mb-8">Ready to Build?</h2>
            <div className="flex justify-center md:justify-start gap-6">
              <SocialIcon icon={<LinkedinIcon />} href={PORTFOLIO_INFO.linkedin} />
              <SocialIcon icon={<GithubIcon />} href={PORTFOLIO_INFO.github} />
            </div>
          </div>
          <div className="text-2xl font-black text-purple-400">{PORTFOLIO_INFO.email}</div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-gray-600 text-[10px] font-black uppercase tracking-widest flex justify-between">
            <span>&copy; 2026 {PORTFOLIO_INFO.name}</span>
            <span>Based in India / Global Delivery</span>
        </div>
      </footer>
    </div>
  );
}

function TechExplorer() {
  const [activeTab, setActiveTab] = useState('Languages');
  const categories = [
    { id: 'Languages', icon: <Code size={18} />, skills: ['JavaScript', 'TypeScript', 'SQL'] },
    { id: 'Frontend', icon: <Globe size={18} />, skills: ['React.js', 'Next.js', 'Redux', 'Tailwind CSS', 'Material-UI', 'Storybook', 'PWA'] },
    { id: 'Backend', icon: <Terminal size={18} />, skills: ['Node.js', 'Express.js', 'GraphQL', 'REST APIs', 'Microservices', 'WebSockets'] },
    { id: 'Databases', icon: <Database size={18} />, skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prisma', 'TypeORM', 'Mongoose'] },
    { id: 'Cloud/DevOps', icon: <Cloud size={18} />, skills: ['AWS (ECS, EC2, S3, RDS)', 'Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD'] },
    { id: 'Observability', icon: <Cpu size={18} />, skills: ['Grafana', 'Prometheus', 'CloudWatch', 'Logging', 'Metrics'] },
    { id: 'Security', icon: <Lock size={18} />, skills: ['JWT', 'OAuth 2.0', 'API Security', 'VPC', 'CORS'] },
    { id: 'Testing', icon: <ShieldCheck size={18} />, skills: ['Jest', 'Cypress', 'React Testing Lib', 'TDD'] },
  ];

  return (
    <div className="bg-[#0f0f0f] border border-white/5 rounded-[3rem] p-8 md:p-12">
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {categories.map(c => (
          <button
            key={c.id}
            onClick={() => setActiveTab(c.id)}
            className={`px-8 py-3 rounded-2xl font-black text-sm transition-all flex items-center gap-3 ${activeTab === c.id ? 'bg-white text-black scale-105' : 'bg-white/5 text-gray-500 hover:text-white'}`}
          >
            {c.icon} {c.id}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {categories.find(c => c.id === activeTab)?.skills.map(s => (
            <div key={s} className="bg-black/40 border border-white/5 p-6 rounded-2xl text-center group hover:border-purple-500/50 transition-all">
              <div className="text-gray-400 font-bold group-hover:text-white transition-colors">{s}</div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  return (
    <div className="bg-[#0d0d0d] rounded-[2.5rem] border border-white/5 p-10 md:p-12 hover:border-purple-500/30 transition-all group">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-3xl font-black mb-4 group-hover:text-purple-400 transition-colors">{project.name}</h3>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t: string) => (
              <span key={t} className="text-[9px] font-black uppercase text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full">{t}</span>
            ))}
          </div>
        </div>
        <ExternalLink size={24} className="text-gray-600 group-hover:text-white transition-colors" />
      </div>
      <p className="text-gray-400 text-sm leading-relaxed mb-8">{project.problem}</p>
      <div className="text-xs font-bold text-emerald-400 italic mb-10">&quot;{project.achievement}&quot;</div>
      <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest group-hover:gap-4 transition-all">
        Case Study <ChevronRight size={14} className="text-purple-500" />
      </button>
    </div>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-gray-500 hover:bg-white hover:text-black transition-all transform hover:-translate-y-1">
      {icon}
    </a>
  );
}

function GithubIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>; }
function LinkedinIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>; }

const PROJECTS = [
  { 
    name: 'Pony UP POS', 
    tech: ['Node.js', 'MongoDB', 'Redis', 'AWS ECS', 'Docker'], 
    problem: 'Architected a highly available, distributed Point-of-Sale system for high-traffic retail chains requiring real-time, multi-store inventory synchronization without locks or race conditions.', 
    achievement: 'Implemented Redis caching and horizontal scaling, reducing global API response times by 45% and successfully handling 10,000+ concurrent transactions during peak sales.' 
  },
  { 
    name: 'Hello Backpack', 
    tech: ['Next.js', 'TypeScript', 'WebSockets', 'WebRTC', 'PostgreSQL'], 
    problem: 'Designed a HIPAA-compliant telemedicine platform requiring ultra-low latency real-time patient-doctor video communication and secure end-to-end encrypted messaging.', 
    achievement: 'Achieved 99.99% uptime and perfect 100/100 Lighthouse performance scores, allowing seamless streaming for over 50,000 active monthly patients.' 
  },
  { 
    name: 'Truckpedia', 
    tech: ['Node.js', 'MySQL', 'Redis', 'Kafka', 'Kubernetes'], 
    problem: 'Engineered a complex logistics tracking and fleet management system for cross-country shipment orchestration, involving thousands of live GPS data points streaming simultaneously.', 
    achievement: 'Integrated Kafka for event streaming and optimized complex SQL indexing strategies, resulting in 60% faster query execution and zero data loss across millions of daily events.' 
  },
  { 
    name: 'Makua Fintech', 
    tech: ['Next.js', 'TypeScript', 'Stripe', 'AWS KMS', 'PostgreSQL'], 
    problem: 'Led the backend architecture of a secure payment bridge platform for non-profit organizations, requiring rigorous financial compliance, fraud detection, and failover mechanisms.', 
    achievement: 'Successfully and securely processed over $1M+ in donations with zero security breaches, utilizing advanced idempotency keys and distributed tracing for transaction reliability.'
  }
];
