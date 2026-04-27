/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Target, 
  LineChart, 
  Settings, 
  Search, 
  Users, 
  Share2, 
  PenTool, 
  MessageSquare, 
  BarChart3,
  TrendingUp,
  Zap,
  CheckCircle2,
  Rocket
} from 'lucide-react';

// --- Types ---
interface SlideData {
  id: string;
  type: 'hero' | 'summary' | 'details' | 'pricing' | 'offer';
  title: string;
  subtitle?: string;
  content?: React.ReactNode;
  bg?: string;
  accent?: string;
}

// --- Components ---

const ProgressBar = ({ current, total }: { current: number, total: number }) => (
  <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-50">
    {Array.from({ length: total }).map((_, i) => (
      <div 
        key={i}
        className={`h-1.5 rounded-full transition-all duration-500 ${
          i === current ? 'w-8 bg-orange-primary' : 'w-1.5 bg-white/20'
        }`}
      />
    ))}
  </div>
);

const Slide = ({ slide, isActive, direction }: { slide: SlideData, isActive: boolean, direction: number }) => {
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      zIndex: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
      zIndex: 0,
    }),
  };

  return (
    <AnimatePresence initial={false} custom={direction}>
      {isActive && (
        <motion.div
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className={`absolute inset-0 flex items-center justify-center p-6 md:p-12 overflow-hidden ${slide.bg || 'bg-deep-teal'}`}
        >
          {/* Background Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="max-w-6xl w-full z-10">
            {slide.content}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides: SlideData[] = [
    {
      id: 'hero',
      type: 'hero',
      title: 'Plano de Marketing',
      subtitle: 'Google Ads & Redes Sociais',
      bg: 'bg-deep-teal',
      content: (
        <div className="text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1 rounded-full border border-orange-primary/30 bg-orange-primary/10 text-orange-primary text-sm font-bold tracking-[0.2em] uppercase mb-4"
          >
            Vedapen • Estratégia de Crescimento
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-9xl font-black text-white leading-none tracking-tighter"
          >
            PLANO DE <span className="text-orange-primary">MARKETING</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-3xl text-teal-100 max-w-3xl mx-auto font-medium opacity-80 uppercase tracking-widest"
          >
            Google Ads & Redes Sociais da Vedapen
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="pt-12"
          >
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "#ff9c33" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => paginate(1)}
              className="px-10 py-5 bg-orange-primary text-deep-teal rounded-none font-black text-xl shadow-2xl flex items-center gap-3 mx-auto uppercase tracking-tighter"
            >
              Iniciar Apresentação <ChevronRight size={24} strokeWidth={3} />
            </motion.button>
          </motion.div>
        </div>
      )
    },
    {
      id: 'traffic-1',
      type: 'details',
      title: '🎯 Gestão de Tráfego',
      bg: 'bg-deep-teal',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <p className="text-orange-primary font-black text-sm uppercase tracking-[0.3em]">Mídia Paga // Solução 01</p>
              <h3 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-none uppercase">
                Foco em <br/><span className="text-orange-primary">Conversão</span>
              </h3>
            </div>
            <div className="space-y-8">
              {[
                { 
                  icon: <LineChart className="text-orange-primary" />, 
                  title: 'Planejamento Estratégico', 
                  desc: 'Alocação inteligente de budget, metas de CPL/ROAS e desenho de funil completo.' 
                },
                { 
                  icon: <Settings className="text-orange-primary" />, 
                  title: 'Execução Técnica', 
                  desc: 'Setup de Pixels, APIs de conversão e GA4. Segmentação cirúrgica de público.' 
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="flex gap-6 p-8 bg-card-teal border border-white/5 shadow-2xl"
                >
                  <div className="p-4 bg-white/5 rounded-none h-fit border border-white/10">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xl uppercase tracking-tighter mb-2">{item.title}</h4>
                    <p className="text-teal-100/60 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="aspect-square bg-card-teal border-4 border-orange-primary/20 flex items-center justify-center relative overflow-hidden group shadow-[0_0_100px_rgba(255,140,0,0.1)]">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                 className="absolute inset-0 opacity-10"
               >
                 <div className="absolute top-0 left-1/2 w-full h-full border-[2px] border-dashed border-orange-primary rounded-full -translate-x-1/2" />
               </motion.div>
               <Target size={160} strokeWidth={2.5} className="text-orange-primary group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute top-0 left-0 px-6 py-3 bg-orange-primary text-deep-teal font-black text-xs tracking-widest uppercase">
                 ROAS_MAX_VAL
               </div>
               <div className="absolute bottom-0 right-0 px-6 py-3 bg-white/10 text-white font-mono text-[10px] tracking-widest uppercase">
                 Pixel: ACTIVE-2024
               </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'traffic-2',
      type: 'summary',
      title: 'Otimização Contínua',
      bg: 'bg-deep-teal',
      content: (
        <div className="space-y-16">
          <div className="text-center space-y-6">
             <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase leading-none">Otimização <span className="text-orange-primary">&</span> Análise</h2>
             <p className="text-teal-200/40 max-w-3xl mx-auto text-lg font-bold uppercase tracking-widest">Leitura diária de dados para escalar lucros e pausar prejuízos.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: <BarChart3 />, title: 'Análise Diária', desc: 'Leitura constante para escalar o que traz lucro e pausar o que não funciona.' },
              { icon: <Zap />, title: 'Testes A/B', desc: 'Variações de criativos e copys para reduzir o custo do seu lead continuamente.' },
              { icon: <TrendingUp />, title: 'Remarketing', desc: 'Estratégias agressivas para recuperar quem visitou o site e não converteu.' }
            ].map((card, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 bg-card-teal border border-white/5 hover:border-orange-primary/30 transition-all space-y-6 group"
              >
                <div className="p-4 bg-orange-primary text-deep-teal rounded-none w-fit shadow-2xl group-hover:bg-orange-secondary transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{card.title}</h3>
                <p className="text-teal-100/50 font-medium leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="p-8 md:p-12 bg-orange-primary flex flex-col md:flex-row items-center justify-between gap-8 border-b-8 border-deep-teal shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="z-10">
              <h4 className="text-deep-teal font-black text-3xl md:text-4xl uppercase tracking-tighter">Investimento Mensal</h4>
              <p className="text-deep-teal/70 font-black text-sm uppercase tracking-widest mt-1">Gestão de Tráfego de Alta Performance</p>
            </div>
            <div className="text-deep-teal font-black text-5xl md:text-6xl tracking-tighter z-10">
              R$ 997 <span className="text-xl font-bold opacity-60 uppercase">/ mês</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'social-1',
      type: 'details',
      title: '📱 Gestão de Redes Sociais',
      bg: 'bg-deep-teal',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative hidden md:block">
            <div className="aspect-[4/5] bg-card-teal border-l-8 border-orange-primary p-10 flex flex-col gap-8 shadow-2xl">
              <div className="h-16 w-full bg-white/5 border border-white/10 flex items-center px-6 gap-4">
                <div className="w-8 h-8 rounded-none bg-orange-primary" />
                <div className="w-32 h-2 bg-white/20" />
              </div>
              <div className="flex-1 bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden relative">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 15, repeat: Infinity }}
                  className="opacity-20"
                >
                  <Share2 size={120} className="text-orange-primary" />
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <p className="text-white font-black text-4xl uppercase tracking-tighter leading-none text-center px-4">Branding<br/><span className="text-orange-primary">Emocional</span></p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-16 h-6 bg-orange-primary/30" />
                  <div className="w-12 h-6 bg-white/5" />
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-10">
            <div className="space-y-4">
              <p className="text-orange-primary font-black text-sm uppercase tracking-[0.3em]">Orgânico // Solução 02</p>
              <h3 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-none uppercase">Presença <br/><span className="text-orange-primary">Social</span></h3>
            </div>
            <div className="space-y-8">
              {[
                { 
                  icon: <Search className="text-orange-secondary" />, 
                  title: 'Estratégia de Conteúdo', 
                  desc: 'Linha editorial, calendário constante e SEO Social para ser encontrado.' 
                },
                { 
                  icon: <PenTool className="text-orange-secondary" />, 
                  title: 'Produção e Curadoria', 
                  desc: 'Briefing criativo, Storytelling e Reels/Carrosséis que geram conexão.' 
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="flex gap-6 p-8 bg-card-teal border border-white/5 shadow-2xl"
                >
                  <div className="p-4 bg-white/5 border border-white/10 h-fit">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-black text-xl uppercase tracking-tighter mb-2">{item.title}</h4>
                    <p className="text-teal-100/60 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'social-2',
      type: 'pricing',
      title: 'Valor Redes Sociais',
      bg: 'bg-deep-teal',
      content: (
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="px-8 py-3 bg-orange-primary/10 text-orange-primary border border-orange-primary/30 inline-block font-black text-sm uppercase tracking-[0.4em]">
            Branding & Retenção
          </div>
          <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none">Comunidade <br/><span className="text-orange-primary">Engajada</span></h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
             <div className="p-10 bg-card-teal border-l-4 border-orange-primary shadow-2xl">
               <h4 className="text-orange-primary font-black text-xl uppercase tracking-tighter mb-4 flex items-center gap-3">
                 <CheckCircle2 size={20} /> Storytelling
               </h4>
               <p className="text-teal-100/60 font-medium leading-relaxed">Desenvolvimento de narrativas que humanizam a Vedapen, criando identificação imediata e conexão profunda com seus clientes ideais.</p>
             </div>
             <div className="p-10 bg-card-teal border-l-4 border-orange-primary shadow-2xl">
               <h4 className="text-orange-primary font-black text-xl uppercase tracking-tighter mb-4 flex items-center gap-3">
                 <CheckCircle2 size={20} /> SEO Social
               </h4>
               <p className="text-teal-100/60 font-medium leading-relaxed">Otimização estratégica de legendas, bios e perfis para garantir o topo das buscas dentro do Instagram, TikTok e LinkedIn.</p>
             </div>
          </div>

          <div className="p-12 bg-accent-teal border-r-8 border-orange-primary flex flex-col md:flex-row items-center justify-between gap-10 mt-16 shadow-2xl backdrop-blur-xl">
            <div className="text-left">
              <h4 className="text-white font-black text-4xl uppercase tracking-tighter">Investimento Mensal</h4>
              <p className="text-orange-secondary font-black text-sm uppercase tracking-widest mt-1">Gestão Completa de Canais Orgânicos</p>
            </div>
            <div className="text-white font-black text-6xl tracking-tighter">
              R$ 997 <span className="text-xl font-bold opacity-40 uppercase">/ mês</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'combo',
      type: 'offer',
      title: 'A Oferta Matadora',
      bg: 'bg-deep-teal',
      content: (
        <div className="space-y-16">
          <div className="text-center space-y-10">
             <motion.div 
               animate={{ y: [0, -10, 0] }} 
               transition={{ duration: 3, repeat: Infinity }}
               className="bg-orange-primary text-deep-teal px-10 py-3 font-black text-sm uppercase tracking-[0.5em] inline-block shadow-2xl"
             >
               OFERTA EXCLUSIVA VEDAPEN
             </motion.div>
             <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase leading-none">Poder <br/><span className="text-orange-primary">Absoluto</span></h2>
             <p className="text-teal-200/40 max-w-3xl mx-auto text-lg md:text-xl font-bold uppercase tracking-widest">A Sinergia definitiva entre o motor de vendas e a força da sua marca.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-4 border-white/5 shadow-2xl overflow-hidden">
            <div className="p-12 bg-card-teal/80 border-r-4 border-white/5 flex flex-col justify-between group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Target size={120} />
              </div>
              <div className="space-y-8 z-10">
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-orange-primary flex items-center justify-center shrink-0">
                    <Target className="text-deep-teal" size={28} strokeWidth={3} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">Tráfego Pago</h3>
                </div>
                <ul className="space-y-4">
                  {['Planejamento 360', 'Google & Meta Ads', 'Rastreamento Integrado', 'Otimização Mensal'].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-white font-bold uppercase tracking-widest text-sm">
                      <div className="w-2 h-2 bg-orange-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 pt-8 border-t border-white/10">
                <span className="text-teal-100/30 text-xs font-black uppercase tracking-widest block mb-2">Individual:</span>
                <span className="text-white/30 font-black text-2xl line-through tracking-tighter">R$ 997 / mês</span>
              </div>
            </div>
            
            <div className="p-12 bg-accent-teal/80 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Users size={120} />
              </div>
              <div className="space-y-8 z-10">
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="w-14 h-14 md:w-16 md:h-16 bg-white flex items-center justify-center shrink-0">
                    <Users className="text-deep-teal" size={28} strokeWidth={3} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">Gestão Social</h3>
                </div>
                <ul className="space-y-4">
                  {['Curadoria Criativa', 'Estratégia de Conteúdo', 'Branding Digital', 'Análise de Sentimento'].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-white font-bold uppercase tracking-widest text-sm">
                      <div className="w-2 h-2 bg-white" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 pt-8 border-t border-white/10">
                <span className="text-teal-100/30 text-xs font-black uppercase tracking-widest block mb-2">Individual:</span>
                <span className="text-white/30 font-black text-2xl line-through tracking-tighter">R$ 997 / mês</span>
              </div>
            </div>
          </div>

          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="relative p-10 md:p-16 bg-gradient-to-br from-orange-primary via-orange-secondary to-orange-primary text-deep-teal overflow-hidden shadow-[0_0_80px_rgba(255,140,0,0.4)] border-b-8 border-deep-teal group scale-105 z-20"
          >
            <div className="absolute top-0 right-0 p-16 -translate-y-1/2 translate-x-1/2 opacity-20 pointer-events-none group-hover:scale-125 transition-transform duration-1000">
              <Rocket size={500} />
            </div>
            <div className="absolute -inset-1 bg-white/20 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-1000" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="text-center md:text-left space-y-4">
                <div className="inline-block bg-deep-teal text-white px-4 py-1 text-xs font-black uppercase tracking-[0.3em] mb-2">Combo Prime</div>
                <h3 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-none">Plano Completo</h3>
                <p className="text-deep-teal font-black text-base md:text-lg uppercase tracking-widest opacity-80">Domínio Total: Tráfego + Redes Sociais</p>
              </div>
              <div className="flex flex-col items-center md:items-end">
                <div className="flex items-center gap-4 mb-3">
                   <span className="text-deep-teal/40 font-black text-3xl line-through tracking-tighter">R$ 1.994</span>
                   <span className="bg-deep-teal text-white px-4 py-2 text-xs font-black uppercase tracking-widest animate-pulse">ECONOMIZE R$ 97</span>
                </div>
                <div className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none">
                  R$ 1.897 <span className="text-lg md:text-xl font-bold uppercase opacity-60">/ mês</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )
    },
    {
      id: 'final',
      type: 'hero',
      title: 'Vamos Começar?',
      bg: 'bg-deep-teal',
      content: (
        <div className="text-center space-y-16">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl lg:text-9xl font-black text-white tracking-tighter leading-none uppercase">DOMINE <br/><span className="text-orange-primary">O MERCADO</span></h2>
            <p className="text-lg md:text-2xl text-teal-100/40 max-w-4xl mx-auto font-black uppercase tracking-[0.3em]">A Vedapen está pronta para o próximo nível.</p>
          </div>
          
          <div className="flex flex-col items-center gap-4">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12, delay: 0.5 }}
              className="p-6 bg-orange-primary text-deep-teal rounded-full"
            >
              <Rocket size={48} strokeWidth={3} />
            </motion.div>
            <p className="text-orange-primary font-black text-xl uppercase tracking-widest">Fim da Apresentação</p>
          </div>

          <div className="pt-24 grid grid-cols-2 md:grid-cols-4 gap-12 opacity-20 filter grayscale hover:grayscale-0 transition-all duration-700">
            <div className="text-white font-black tracking-[0.2em] text-xl border-t border-white/20 pt-4">GOOGLE ADS</div>
            <div className="text-white font-black tracking-[0.2em] text-xl border-t border-white/20 pt-4">META ADS</div>
            <div className="text-white font-black tracking-[0.2em] text-xl border-t border-white/20 pt-4">TIKTOK ADS</div>
            <div className="text-white font-black tracking-[0.2em] text-xl border-t border-white/20 pt-4">SEO MASTER</div>
          </div>
        </div>
      )
    }
  ];

  const paginate = (newDirection: number) => {
    const nextIndex = currentSlide + newDirection;
    if (nextIndex >= 0 && nextIndex < slides.length) {
      setDirection(newDirection);
      setCurrentSlide(nextIndex);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <div className="relative h-screen w-full bg-deep-teal text-white overflow-hidden font-sans selection:bg-orange-primary/30">
      <Slide 
        slide={slides[currentSlide]} 
        isActive={true} 
        direction={direction} 
      />

      {/* Navigation UI */}
      <div className="fixed top-8 left-8 z-50 flex items-center gap-4">
        <div className="w-12 h-12 bg-orange-primary text-deep-teal flex items-center justify-center font-black text-2xl border-b-4 border-deep-teal shadow-xl">
          V
        </div>
        <div className="hidden md:block">
           <p className="text-white font-black text-sm leading-none uppercase tracking-widest">Vedapen</p>
           <p className="text-orange-secondary text-[10px] font-black uppercase tracking-[0.2em] mt-1">Marketing // 2024</p>
        </div>
      </div>

      <div className="fixed top-8 right-8 z-50 flex gap-4">
         <motion.button 
           whileHover={{ scale: 1.1, backgroundColor: "#ff8c00", color: "#003b3d" }}
           whileTap={{ scale: 0.9 }}
           onClick={() => paginate(-1)}
           disabled={currentSlide === 0}
           className="w-14 h-14 bg-accent-teal border border-white/10 flex items-center justify-center transition-colors disabled:opacity-10 group"
         >
           <ChevronLeft strokeWidth={3} />
         </motion.button>
         <motion.button 
           whileHover={{ scale: 1.1, backgroundColor: "#ff8c00", color: "#003b3d" }}
           whileTap={{ scale: 0.9 }}
           onClick={() => paginate(1)}
           disabled={currentSlide === slides.length - 1}
           className="w-14 h-14 bg-accent-teal border border-white/10 flex items-center justify-center transition-colors disabled:opacity-10 group"
         >
           <ChevronRight strokeWidth={3} />
         </motion.button>
      </div>

      <ProgressBar current={currentSlide} total={slides.length} />

      {/* Slide number counter */}
      <div className="fixed bottom-8 right-12 z-50 text-white/20 font-black text-xs tracking-[0.5em] uppercase">
        STAGE ID: {String(currentSlide + 1).padStart(2, '0')} // {slides.length}
      </div>
    </div>
  );
}
