'use client';

import { LucideIcon, User, Server, Database, Brain, Globe, Shield, Search, Cloud, Layers, Activity, Lock, Layers2, Network, Cpu, Terminal } from 'lucide-react';
import { useMemo } from 'react';

const icons: Record<string, LucideIcon> = {
  user: User,
  client: User,
  server: Server,
  database: Database,
  brain: Brain,
  ai: Brain,
  ml: Brain,
  globe: Globe,
  api: Globe,
  shield: Shield,
  auth: Shield,
  search: Search,
  cloud: Cloud,
  aws: Cloud,
  layers: Layers,
  activity: Activity,
  monitoring: Activity,
  lock: Lock,
  security: Lock,
  k8s: Layers2,
  cluster: Layers2,
  network: Network,
  cpu: Cpu,
  terminal: Terminal,
};

interface Step {
  label: string;
  icon?: string;
  description?: string;
  color?: 'blue' | 'purple' | 'green' | 'orange' | 'red' | 'gray';
}

interface ArchitectureFlowProps {
  steps: Step[];
  title?: string;
  horizontal?: boolean;
}

export default function ArchitectureFlow({ steps, title, horizontal = true }: ArchitectureFlowProps) {
  const colorMap = {
    blue: 'border-blue-500 bg-blue-500/10 text-blue-400',
    purple: 'border-purple-500 bg-purple-500/10 text-purple-400',
    green: 'border-green-500 bg-green-500/10 text-green-400',
    orange: 'border-orange-500 bg-orange-500/10 text-orange-400',
    red: 'border-red-500 bg-red-500/10 text-red-400',
    gray: 'border-gray-500 bg-gray-500/10 text-gray-400',
  };

  const ringMap = {
    blue: 'ring-blue-500/20',
    purple: 'ring-purple-500/20',
    green: 'ring-green-500/20',
    orange: 'ring-orange-500/20',
    red: 'ring-red-500/20',
    gray: 'ring-gray-500/20',
  };

  if (!steps || !Array.isArray(steps)) return null;

  return (
    <div className="my-12 p-8 bg-[#0a0a0a] border border-[#272727] rounded-3xl shadow-2xl overflow-hidden group">
      {title && (
        <div className="mb-10 text-center">
          <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
          <div className="h-1 w-12 bg-blue-500 mx-auto mt-2 rounded-full" />
        </div>
      )}
      
      <div className={`flex ${horizontal ? 'flex-row' : 'flex-col'} items-center justify-center gap-4 flex-wrap`}>
        {steps.map((step, i) => {
          const IconComponent = icons[step.icon?.toLowerCase() || 'server'] || Server;
          const colorClass = colorMap[step.color || 'blue'];
          const ringClass = ringMap[step.color || 'blue'];

          return (
            <div key={i} className="flex items-center flex-col group/step">
               <div className={`
                 relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300
                 ${colorClass} ${ringClass} ring-4 hover:scale-110 hover:shadow-2xl hover:bg-white/5 cursor-default
                 w-40 min-h-[160px] text-center
               `}>
                 <div className="p-3 bg-white/5 rounded-xl mb-4 border border-white/10 group-hover/step:rotate-12 transition-transform duration-300">
                    <IconComponent size={28} />
                 </div>
                 <div className="font-bold text-sm tracking-wide mb-1 transition-colors group-hover/step:text-white uppercase">{step.label}</div>
                 {step.description && (
                   <div className="text-[10px] text-gray-500 font-medium group-hover/step:text-gray-400 transition-colors">{step.description}</div>
                 )}
                 
                 {/* Visual Glow */}
                 <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover/step:opacity-100 transition-opacity blur-xl ${colorClass.split(' ')[1]}`} />
               </div>

               {/* Connector Arrow */}
               {i < steps.length - 1 && (
                 <div className={`
                   flex items-center justify-center 
                   ${horizontal ? 'w-16 h-full' : 'h-16 w-full'}
                 `}>
                   <div className={`
                     ${horizontal ? 'h-[2px] w-full' : 'w-[2px] h-full'} 
                     bg-gradient-to-r from-blue-500/50 to-purple-500/50 relative
                   `}>
                     <div className={`
                       absolute ${horizontal ? 'right-0 -top-[3px]' : 'bottom-0 -left-[3px]'} 
                       w-2 h-2 border-t-2 border-r-2 border-purple-500/80 
                       ${horizontal ? 'rotate-45' : 'rotate-[135deg]'}
                     `} />
                   </div>
                 </div>
               )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
