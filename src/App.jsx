import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, MessageSquare, Cpu, ArrowRight, ShieldCheck, BarChart3 } from 'lucide-react';
import ModalForm from './components/ModalForm';

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans">
      
      {/* Navbar Minimalista */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 flex justify-between items-center bg-gradient-to-b from-black/90 to-transparent backdrop-blur-sm">
        <div className="text-xl font-bold tracking-tighter text-white">SYNAPSE<span className="text-gray-500">.AI</span></div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-2 border border-white/10 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-all bg-white/5 backdrop-blur-md text-white"
        >
          Iniciar Diagnóstico
        </button>
      </nav>

      {/* Hero Section */}
      <div className="relative min-h-screen">
        {/* Background Video Nativo */}
        <div className="absolute inset-0 z-0 overflow-hidden opacity-60">
           <video 
             autoPlay loop muted playsInline 
             className="w-full h-full object-cover"
             src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A/high.mp4"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>

        {/* Hero Content */}
        <main className="relative z-10 flex flex-col items-center justify-center min-h-screen pt-20 px-5 text-center">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.15 } } }} className="max-w-4xl mx-auto">
            
            {/* Insignias de Integración */}
            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3 mb-10 mt-12">
              <span className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm uppercase tracking-widest text-gray-300 backdrop-blur-md">
                <Zap size={14} className="text-yellow-400"/> Integrado con n8n
              </span>
              <span className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm uppercase tracking-widest text-gray-300 backdrop-blur-md">
                <Cpu size={14} className="text-purple-400"/> Flujos con IA
              </span>
            </motion.div>

            {/* Titular */}
            <motion.h1 variants={itemVariants} className="text-5xl md:text-[80px] leading-[1.05] font-medium tracking-tight mb-8 text-white">
              Escala tu negocio con <br/><span className="text-gray-400 italic font-light">inteligencia</span> artificial
            </motion.h1>

            {/* Subtítulo */}
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-14 leading-relaxed">
              Diseñamos infraestructuras de automatización que capturan, nutren y cierran leads desde WhatsApp sin que tengas que intervenir en el proceso.
            </motion.p>

            {/* Botón CTA */}
            <motion.div variants={itemVariants}>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="group relative px-10 py-5 bg-white text-black rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.15)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Automatizar mi negocio <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
                </span>
              </button>
            </motion.div>
          </motion.div>
        </main>
      </div>

      {/* Features Minimalistas */}
      <section className="py-24 px-6 relative z-10 bg-black border-t border-white/5 font-sans">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center md:text-left text-white">
          <div className="space-y-4 flex flex-col items-center md:items-start text-white">
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10"><MessageSquare size={24} className="text-white"/></div>
            <h3 className="text-xl font-medium tracking-tight">WhatsApp Automation</h3>
            <p className="text-gray-500 leading-relaxed">Respuestas instantáneas y cualificación de leads 24/7 con agentes de IA.</p>
          </div>
          <div className="space-y-4 flex flex-col items-center md:items-start text-white">
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10"><BarChart3 size={24} className="text-white"/></div>
            <h3 className="text-xl font-medium tracking-tight">Control Total</h3>
            <p className="text-gray-500 leading-relaxed">Sincronización en Google Sheets de tu facturación y embudo de ventas.</p>
          </div>
          <div className="space-y-4 flex flex-col items-center md:items-start text-white">
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10"><ShieldCheck size={24} className="text-white"/></div>
            <h3 className="text-xl font-medium tracking-tight">Infraestructura n8n</h3>
            <p className="text-gray-500 leading-relaxed">Flujos robustos y escalables que conectan de forma nativa todo tu ecosistema.</p>
          </div>
        </div>
      </section>

      {/* Footer Minimal */}
      <footer className="py-16 px-6 border-t border-white/5 text-center bg-black relative z-10">
        <p className="text-gray-600 text-sm tracking-widest uppercase font-sans">© 2026 SYNAPSE . AI - Engineered for Scale</p>
      </footer>

      {/* Modal Formulario Múltiple */}
      <ModalForm isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
