/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, 
  ShieldCheck, 
  Calendar, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Sparkles, 
  ChevronDown, 
  Menu, 
  X, 
  Video, 
  Building2, 
  CheckCircle2, 
  ArrowRight, 
  BookOpen, 
  UserCheck, 
  Lock
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // State for the Interactive Booking Selector
  const [modality, setModality] = useState<'online' | 'presencial'>('online');
  const [period, setPeriod] = useState<'manha' | 'tarde' | 'noite'>('tarde');
  const [focusArea, setFocusArea] = useState('Ansiedade & Sobrecarga');
  const [patientName, setPatientName] = useState('');

  // FAQ state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Booking Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleWhatsAppRedirect = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const phone = "5511999999999";
    const modText = modality === 'online' ? 'Online (Videochamada)' : 'Presencial (Jardins - SP)';
    const periodText = period === 'manha' ? 'Manhã' : period === 'tarde' ? 'Tarde' : 'Noite';
    const nameStr = patientName.trim() ? `Meu nome é ${patientName}.` : '';
    
    const message = `Olá, Dra. Helena! ${nameStr} Gostaria de agendar uma conversa inicial para alinhamento de psicoterapia. Tenho preferência por atendimento ${modText} no período da ${periodText} (Foco: ${focusArea}). Poderia me orientar sobre horários disponíveis?`;
    
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank');
  };

  const faqList = [
    {
      q: "Como funciona a primeira sessão e qual o seu objetivo?",
      a: "A primeira sessão é um momento de acolhimento inicial e escuta atenta. Conversaremos sobre o que motivou a busca por ajuda, sua história recente e suas expectativas em relação à psicoterapia. É também uma oportunidade para você conhecer minha abordagem e avaliar se sente conforto e segurança no espaço terapêutico."
    },
    {
      q: "Qual a duração das sessões e com que frequência ocorrem?",
      a: "As sessões de psicoterapia individual têm duração de 50 minutos e ocorrem semanalmente, em dia e horário fixos combinados previamente. A regularidade semanal é fundamental para a construção de um vínculo seguro e para a profundidade do processo de elaboração emocional."
    },
    {
      q: "Como funciona o atendimento online e o presencial?",
      a: "O atendimento online é realizado por videochamada em plataforma segura e sigilosa, permitindo que você seja atendido de onde estiver (Brasil ou exterior), desde que em um espaço privativo e com boa conexão. O atendimento presencial ocorre em consultório particular acolhedor e silencioso localizado no bairro dos Jardins, em São Paulo - SP."
    },
    {
      q: "Você emite recibo para reembolso de convênio médico?",
      a: "Sim. Forneço recibo detalhado (Nota de Honorários Profissionais) com todas as informações exigidas pelo seu plano de saúde (como CRP, CPF e CID, quando aplicável) para que você possa solicitar o reembolso integral ou parcial junto à sua operadora de saúde, conforme o seu plano."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F7F3] text-[#1C2421] selection:bg-[#B66E54] selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/5511999999999?text=Olá,%20Dra.%20Helena!%20Gostaria%20de%20sugerir%20uma%20conversa%20sobre%20psicoterapia."
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 bg-[#2F453E] hover:bg-[#22332E] text-white p-4 rounded-full shadow-[0_12px_32px_rgba(47,69,62,0.25)] flex items-center justify-center transition-colors group"
        aria-label="Contato rápido via WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out text-sm font-medium">
          Conversar pelo WhatsApp
        </span>
      </motion.a>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 bg-[#F9F7F3]/90 backdrop-blur-md border-b border-[#2F453E]/10 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo / Monogram */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-[#2F453E] text-[#F9F7F3] flex items-center justify-center font-editorial text-xl font-bold tracking-wider shadow-inner group-hover:bg-[#B66E54] transition-colors">
              HV
            </div>
            <div>
              <span className="font-editorial text-lg md:text-xl font-bold tracking-wide block leading-tight text-[#1C2421]">
                Dra. Helena Vasconcelos
              </span>
              <span className="text-xs uppercase tracking-widest text-[#525C58] font-medium block">
                Psicologia Clínica • CRP 06/148920
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#525C58]">
            <a href="#abordagem" className="hover:text-[#2F453E] transition-colors">Abordagem</a>
            <a href="#areas" className="hover:text-[#2F453E] transition-colors">Áreas de Cuidado</a>
            <a href="#sobre" className="hover:text-[#2F453E] transition-colors">Sobre Mim</a>
            <a href="#jornada" className="hover:text-[#2F453E] transition-colors">Como Funciona</a>
            <a href="#faq" className="hover:text-[#2F453E] transition-colors">Dúvidas</a>
          </nav>

          {/* CTA Header */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#2F453E] hover:bg-[#22332E] text-white text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all transform active:scale-98"
            >
              Agendar Conversa
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#2F453E] hover:bg-[#F1EDE4] rounded-lg transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#F9F7F3] border-b border-[#2F453E]/10 px-6 py-6 space-y-4"
            >
              <a
                href="#abordagem"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#1C2421] hover:text-[#B66E54]"
              >
                Abordagem
              </a>
              <a
                href="#areas"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#1C2421] hover:text-[#B66E54]"
              >
                Áreas de Cuidado
              </a>
              <a
                href="#sobre"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#1C2421] hover:text-[#B66E54]"
              >
                Sobre Mim
              </a>
              <a
                href="#jornada"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#1C2421] hover:text-[#B66E54]"
              >
                Como Funciona
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#1C2421] hover:text-[#B66E54]"
              >
                Dúvidas Frequentes
              </a>
              <div className="pt-4 border-t border-[#2F453E]/10">
                <button
                  onClick={() => { setMobileMenuOpen(false); setIsModalOpen(true); }}
                  className="w-full py-3 rounded-full bg-[#2F453E] text-white text-center font-medium shadow"
                >
                  Agendar Conversa Inicial
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden bg-[#F9F7F3]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-8"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F1EDE4] border border-[#2F453E]/15 text-[#2F453E] text-xs font-semibold tracking-wider uppercase">
                <ShieldCheck className="w-4 h-4 text-[#B66E54]" />
                Sigilo Profissional Absoluto • CRP 06/148920
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] leading-[1.08] text-[#1C2421]">
                Um espaço seguro de <span className="italic text-[#B66E54]">escuta</span>, <span className="italic text-[#B66E54]">pausa</span> e elaboração para o que pesa hoje.
              </h1>

              <p className="text-lg md:text-xl text-[#525C58] font-normal leading-relaxed max-w-2xl">
                Psicoterapia individual para adultos. Um convite para redescobrir o compasso interno diante da ansiedade, das transições de vida e do esgotamento mental. Atendimento online para todo o Brasil e presencial nos Jardins, São Paulo.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('agendamento');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-4 rounded-full bg-[#2F453E] hover:bg-[#22332E] text-white font-medium text-base tracking-wide shadow-[0_10px_25px_rgba(47,69,62,0.2)] hover:shadow-lg transition-all transform active:scale-98 flex items-center justify-center gap-3 group"
                >
                  <span>Agendar Primeira Sessão</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="#jornada"
                  className="px-7 py-4 rounded-full bg-transparent hover:bg-[#F1EDE4] border border-[#2F453E]/25 text-[#1C2421] font-medium text-base text-center transition-all"
                >
                  Entender como funciona
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-[#2F453E]/10 grid grid-cols-3 gap-6 text-sm text-[#525C58]">
                <div>
                  <strong className="block text-[#1C2421] font-editorial text-2xl font-bold">50 min</strong>
                  <span>Duração por sessão</span>
                </div>
                <div>
                  <strong className="block text-[#1C2421] font-editorial text-2xl font-bold">Online & Pres.</strong>
                  <span>Jardins, São Paulo</span>
                </div>
                <div>
                  <strong className="block text-[#1C2421] font-editorial text-2xl font-bold">Adultos</strong>
                  <span>Foco clínico dedicado</span>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative background framing shape */}
                <div className="absolute -inset-4 rounded-[2.5rem] bg-[#F1EDE4] -z-10 transform rotate-1 scale-[1.02]" />
                
                <div className="overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(47,69,62,0.12)] border border-[#2F453E]/15 bg-white">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"
                    alt="Consultório acolhedor de psicologia com iluminação natural"
                    className="w-full h-[460px] md:h-[520px] object-cover object-center filter saturate-[0.95]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C2421]/60 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-xs uppercase tracking-widest text-[#F1EDE4] font-medium mb-1">Consultório • São Paulo</span>
                    <p className="font-editorial text-xl italic font-medium">"O autoconhecimento não é um destino, mas o modo como habitamos a nossa própria história."</p>
                  </div>
                </div>

                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-[0_12px_32px_rgba(47,69,62,0.12)] border border-[#2F453E]/10 hidden sm:flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F1EDE4] text-[#2F453E] flex items-center justify-center font-bold">
                    <Heart className="w-5 h-5 text-[#B66E54]" />
                  </div>
                  <div>
                    <span className="block text-xs text-[#525C58]">Abordagem</span>
                    <strong className="block text-sm text-[#1C2421]">Humanizada & Acolhedora</strong>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Abordagem / Manifesto Section */}
      <section id="abordagem" className="py-24 bg-[#F1EDE4] border-y border-[#2F453E]/10">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B66E54] bg-white px-3.5 py-1.5 rounded-full inline-block border border-[#2F453E]/10">
            Nossa Proposta Terapêutica
          </span>

          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421] leading-snug">
            Um refúgio para desacelerar o ritmo e reencontrar clareza diante das exigências da vida moderna.
          </h2>

          <p className="text-lg md:text-xl text-[#525C58] leading-relaxed max-w-3xl mx-auto">
            Vivemos em uma cultura que cultiva a urgência e a autossuficiência extrema. Na psicoterapia, propongo o oposto: um tempo dedicado inteiramente a você, sem pressa de dar respostas prontas, onde cada pensamento, angústia ou dúvida pode ser acolhido com respeito e profundidade.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 text-left">
            <div className="bg-white p-6 rounded-2xl border border-[#2F453E]/10 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#F9F7F3] text-[#2F453E] flex items-center justify-center mb-4 font-bold">
                01
              </div>
              <h3 className="font-editorial text-xl font-bold mb-2 text-[#1C2421]">Escuta Sem Julgamentos</h3>
              <p className="text-sm text-[#525C58] leading-relaxed">
                Um espaço ético e confidencial onde você pode expressar suas vulnerabilidades mais profundas com total liberdade.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#2F453E]/10 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#F9F7F3] text-[#2F453E] flex items-center justify-center mb-4 font-bold">
                02
              </div>
              <h3 className="font-editorial text-xl font-bold mb-2 text-[#1C2421]">Elaboração e Sentido</h3>
              <p className="text-sm text-[#525C58] leading-relaxed">
                Mais do que aliviar sintomas, buscamos compreender a raiz dos padrões repetitivos que impedem sua realização pessoal.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#2F453E]/10 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#F9F7F3] text-[#2F453E] flex items-center justify-center mb-4 font-bold">
                03
              </div>
              <h3 className="font-editorial text-xl font-bold mb-2 text-[#1C2421]">Autonomia Emocional</h3>
              <p className="text-sm text-[#525C58] leading-relaxed">
                Desenvolvimento de recursos internos para lidar com escolhas difíceis, limites nas relações e autocuidado genuíno.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Áreas de Cuidado (Bento Grid Assimétrico) */}
      <section id="areas" className="py-24 md:py-32 bg-[#F9F7F3]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B66E54] bg-[#F1EDE4] px-3.5 py-1.5 rounded-full inline-block border border-[#2F453E]/10 mb-4">
              Áreas de Cuidado
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421]">
              Questões que acompanhamos na prática clínica
            </h2>
            <p className="text-[#525C58] text-base md:text-lg mt-4">
              Cada demanda humana é singular. Abaixo estão os principais temas que costumam trazer nossos pacientes ao consultório.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 2x1 (Featured) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="md:col-span-2 bg-white p-8 md:p-10 rounded-3xl border border-[#2F453E]/12 shadow-[0_12px_32px_-12px_rgba(47,69,62,0.06)] flex flex-col justify-between relative overflow-group"
            >
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#2F453E]">
                <Sparkles className="w-6 h-6 text-[#B66E54]" />
              </div>
              
              <div className="max-w-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B66E54] block mb-2">Demanda Frequente</span>
                <h3 className="font-editorial text-2xl md:text-3xl font-bold text-[#1C2421] mb-4">
                  Ansiedade, Esgotamento & Sobrecarga Mental
                </h3>
                <p className="text-[#525C58] text-base md:text-lg leading-relaxed mb-6">
                  Sensação constante de alerta, preocupação excessiva com o futuro, dificuldade para desligar a mente ao deitar, burnout profissional e o peso de tentar dar conta de tudo sem falhar.
                </p>
              </div>

              <div className="pt-6 border-t border-[#2F453E]/10 flex items-center justify-between text-sm text-[#2F453E] font-medium">
                <span>Trabalho focado na regulação emocional e pausas conscientes</span>
                <span className="text-[#B66E54] group-hover:translate-x-1 transition-transform">Saiba mais →</span>
              </div>
            </motion.div>

            {/* Card 1x1: Transições de Vida & Luto */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-white p-8 rounded-3xl border border-[#2F453E]/12 shadow-[0_12px_32px_-12px_rgba(47,69,62,0.06)] flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#2F453E] mb-4 font-bold">
                  02
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#1C2421] mb-3">
                  Transições de Vida & Luto
                </h3>
                <p className="text-[#525C58] text-sm leading-relaxed mb-6">
                  Mudanças de carreira, términos, perdas significativas, crises de meia-idade e momentos em que o roteiro antigo da vida já não serve mais.
                </p>
              </div>
              <div className="text-xs font-semibold text-[#B66E54] uppercase tracking-wider">
                Elaboração e Reconstrução
              </div>
            </motion.div>

            {/* Card 1x1: Relacionamentos & Limites Afetivos */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-white p-8 rounded-3xl border border-[#2F453E]/12 shadow-[0_12px_32px_-12px_rgba(47,69,62,0.06)] flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#2F453E] mb-4 font-bold">
                  03
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#1C2421] mb-3">
                  Relacionamentos & Limites
                </h3>
                <p className="text-[#525C58] text-sm leading-relaxed mb-6">
                  Dificuldade em dizer "não", dependência emocional, conflitos familiares recorrentes e padrões repetitivos em vínculos amorosos.
                </p>
              </div>
              <div className="text-xs font-semibold text-[#B66E54] uppercase tracking-wider">
                Vínculos Saudáveis
              </div>
            </motion.div>

            {/* Card 1x1 (Span 2 on desktop or 1x1 styled) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="md:col-span-2 bg-white p-8 md:p-10 rounded-3xl border border-[#2F453E]/12 shadow-[0_12px_32px_-12px_rgba(47,69,62,0.06)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#2F453E] mb-4 font-bold">
                  04
                </div>
                <h3 className="font-editorial text-2xl font-bold text-[#1C2421] mb-2">
                  Autoconhecimento & Escolhas
                </h3>
                <p className="text-[#525C58] text-sm md:text-base leading-relaxed max-w-xl">
                  Sensação de estagnação, busca por propósito, autocrítica severa e o desejo de alinhar as próprias escolhas aos valores genuínos, superando a necessidade de aprovação externa.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 rounded-full bg-[#F1EDE4] hover:bg-[#2F453E] hover:text-white text-[#2F453E] text-sm font-medium transition-colors shrink-0"
              >
                Conversar sobre seu caso
              </button>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Sobre Mim Section */}
      <section id="sobre" className="py-24 bg-[#F1EDE4] border-y border-[#2F453E]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden border border-[#2F453E]/15 shadow-xl bg-white">
                <img
                  src="https://images.unsplash.com/photo-1594824813575-b6d85915fb38?auto=format&fit=crop&w=900&q=80"
                  alt="Dra. Helena Vasconcelos - Psicóloga Clínica"
                  className="w-full h-[450px] object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#2F453E] text-white p-6 rounded-2xl shadow-lg hidden sm:block max-w-xs">
                <span className="font-editorial text-lg italic block mb-1">"A escuta é o primeiro passo para a cura."</span>
                <span className="text-xs text-[#F1EDE4] uppercase tracking-widest">— Dra. Helena Vasconcelos</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B66E54] bg-white px-3.5 py-1.5 rounded-full inline-block border border-[#2F453E]/10">
                Sobre Mim
              </span>

              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421]">
                Olá, sou a Helena. Acredito que a terapia é um ato de coragem e cuidado consigo mesmo.
              </h2>

              <p className="text-[#525C58] text-base md:text-lg leading-relaxed">
                Sou psicóloga clínica (CRP 06/148920) com formação voltada à compreensão profunda dos processos subjetivos e emocionais. Minha trajetória é guiada pela convicção de que cada pessoa possui um saber singular sobre suas dores e potencialidades — e o meu papel é oferecer o suporte técnico e a clareza necessária para que esse caminho seja percorrido sem pressa nem julgamentos.
              </p>

              <p className="text-[#525C58] text-base md:text-lg leading-relaxed">
                Mantenho constante atualização acadêmica e participação em grupos de estudos clínicos, garantindo um atendimento ético, embasado e profundamente humanizado.
              </p>

              {/* Credentials / Separated by 1px dividers */}
              <div className="pt-6 space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-[#2F453E]/15 text-sm md:text-base">
                  <span className="font-medium text-[#1C2421]">Registro Profissional</span>
                  <span className="text-[#525C58]">CRP 06/148920 (São Paulo)</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#2F453E]/15 text-sm md:text-base">
                  <span className="font-medium text-[#1C2421]">Formação Acadêmica</span>
                  <span className="text-[#525C58]">Graduação em Psicologia — USP / PUC</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#2F453E]/15 text-sm md:text-base">
                  <span className="font-medium text-[#1C2421]">Especialização</span>
                  <span className="text-[#525C58]">Psicologia Clínica & Psicoterapia para Adultos</span>
                </div>
                <div className="flex items-center justify-between py-3 text-sm md:text-base">
                  <span className="font-medium text-[#1C2421]">Modalidades</span>
                  <span className="text-[#525C58]">Online (Brasil/Exterior) & Presencial (Jardins - SP)</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Jornada do Atendimento (3 Passos) */}
      <section id="jornada" className="py-24 md:py-32 bg-[#F9F7F3]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B66E54] bg-[#F1EDE4] px-3.5 py-1.5 rounded-full inline-block border border-[#2F453E]/10 mb-4">
              Jornada Simples e Transparente
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421]">
              Como iniciar seu processo terapêutico
            </h2>
            <p className="text-[#525C58] text-base md:text-lg mt-4">
              Sem burocracias desnecessárias. Três passos claros para dar o primeiro passo com tranquilidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Step 01 */}
            <div className="bg-white p-8 rounded-3xl border border-[#2F453E]/12 shadow-sm relative">
              <div className="text-4xl font-editorial font-bold text-[#B66E54] mb-4">01</div>
              <h3 className="font-editorial text-2xl font-bold text-[#1C2421] mb-3">Contato Inicial</h3>
              <p className="text-[#525C58] text-sm md:text-base leading-relaxed">
                Você envia uma mensagem através do WhatsApp ou do seletor abaixo informando sua preferência de horário e modalidade. Alinhamos rapidamente as dúvidas iniciais.
              </p>
            </div>

            {/* Step 02 */}
            <div className="bg-white p-8 rounded-3xl border border-[#2F453E]/12 shadow-sm relative">
              <div className="text-4xl font-editorial font-bold text-[#B66E54] mb-4">02</div>
              <h3 className="font-editorial text-2xl font-bold text-[#1C2421] mb-3">Primeira Sessão</h3>
              <p className="text-[#525C58] text-sm md:text-base leading-relaxed">
                Nosso primeiro encontro (50 minutos) é dedicado a compreender suas demandas, sua história e estabelecer o vínculo de confiança necessário para o trabalho.
              </p>
            </div>

            {/* Step 03 */}
            <div className="bg-white p-8 rounded-3xl border border-[#2F453E]/12 shadow-sm relative">
              <div className="text-4xl font-editorial font-bold text-[#B66E54] mb-4">03</div>
              <h3 className="font-editorial text-2xl font-bold text-[#1C2421] mb-3">Acompanhamento</h3>
              <p className="text-[#525C58] text-sm md:text-base leading-relaxed">
                Iniciamos os encontros semanais fixos. Um espaço seguro onde você terá o tempo necessário para elaborar questões e transformar sua relação consigo mesmo.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Booking Selector Widget (CRO / Portfolio Interactive Feature) */}
      <section id="agendamento" className="py-24 bg-[#2F453E] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B66E54] bg-[#F1EDE4] text-[#1C2421] px-3.5 py-1.5 rounded-full inline-block mb-4">
              Simulador de Pré-Agendamento
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-white">
              Monte sua preferência de atendimento
            </h2>
            <p className="text-[#F1EDE4]/80 text-base mt-3">
              Selecione suas preferências abaixo para gerar uma mensagem personalizada para o nosso WhatsApp.
            </p>
          </div>

          <div className="bg-white text-[#1C2421] p-8 md:p-10 rounded-3xl shadow-2xl border border-white/10 space-y-8">
            
            {/* 1. Modalidade */}
            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-[#525C58] mb-3">
                1. Escolha a Modalidade:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setModality('online')}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-4 ${
                    modality === 'online'
                      ? 'border-[#2F453E] bg-[#F1EDE4]/60 ring-2 ring-[#2F453E]/20'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${modality === 'online' ? 'bg-[#2F453E] text-white' : 'bg-gray-100 text-[#525C58]'}`}>
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block font-medium text-[#1C2421]">Online (Videochamada)</strong>
                    <span className="text-xs text-[#525C58]">Para todo o Brasil e exterior</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setModality('presencial')}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-4 ${
                    modality === 'presencial'
                      ? 'border-[#2F453E] bg-[#F1EDE4]/60 ring-2 ring-[#2F453E]/20'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${modality === 'presencial' ? 'bg-[#2F453E] text-white' : 'bg-gray-100 text-[#525C58]'}`}>
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block font-medium text-[#1C2421]">Presencial (São Paulo)</strong>
                    <span className="text-xs text-[#525C58]">Consultório nos Jardins - SP</span>
                  </div>
                </button>
              </div>
            </div>

            {/* 2. Período Preferido */}
            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-[#525C58] mb-3">
                2. Período Preferido:
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'manha', label: 'Manhã', desc: '08h - 12h' },
                  { id: 'tarde', label: 'Tarde', desc: '13h - 18h' },
                  { id: 'noite', label: 'Noite', desc: '19h - 21h' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPeriod(item.id as any)}
                    className={`p-3.5 rounded-2xl border text-center transition-all ${
                      period === item.id
                        ? 'border-[#2F453E] bg-[#2F453E] text-white font-medium shadow'
                        : 'border-gray-200 hover:border-gray-300 text-[#1C2421]'
                    }`}
                  >
                    <span className="block text-sm font-semibold">{item.label}</span>
                    <span className={`block text-xs ${period === item.id ? 'text-[#F1EDE4]' : 'text-[#525C58]'}`}>{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Área de Foco */}
            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-[#525C58] mb-3">
                3. Principal assunto ou foco da busca:
              </label>
              <select
                value={focusArea}
                onChange={(e) => setFocusArea(e.target.value)}
                className="w-full p-4 rounded-2xl border border-gray-200 focus:border-[#2F453E] focus:ring-2 focus:ring-[#2F453E]/20 outline-none text-sm bg-white"
              >
                <option value="Ansiedade & Sobrecarga">Ansiedade, Esgotamento & Sobrecarga Mental</option>
                <option value="Transições de Vida & Luto">Transições de Vida, Mudanças & Luto</option>
                <option value="Relacionamentos & Limites">Relacionamentos, Limites Afetivos & Dependência</option>
                <option value="Autoconhecimento & Propósito">Autoconhecimento, Propósito & Autoestima</option>
                <option value="Outro assunto">Outro assunto / Conversa inicial</option>
              </select>
            </div>

            {/* 4. Nome opcional */}
            <div>
              <label className="block text-sm font-semibold uppercase tracking-wider text-[#525C58] mb-2">
                Seu Nome (Opcional):
              </label>
              <input
                type="text"
                placeholder="Ex: Camila"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full p-4 rounded-2xl border border-gray-200 focus:border-[#2F453E] focus:ring-2 focus:ring-[#2F453E]/20 outline-none text-sm bg-white"
              />
            </div>

            {/* Submit Action */}
            <div className="pt-4">
              <button
                type="button"
                onClick={handleWhatsAppRedirect}
                className="w-full py-4 rounded-2xl bg-[#2F453E] hover:bg-[#22332E] text-white font-medium text-base tracking-wide shadow-lg transition-all flex items-center justify-center gap-3 group"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Iniciar Conversa no WhatsApp com esta Preferência</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-center text-xs text-[#525C58] mt-3">
                O link abrirá o WhatsApp com sua mensagem pronta. Sem compromisso de agendamento imediato.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Interativo (Acordeão) */}
      <section id="faq" className="py-24 md:py-32 bg-[#F9F7F3]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B66E54] bg-[#F1EDE4] px-3.5 py-1.5 rounded-full inline-block border border-[#2F453E]/10 mb-4">
              Esclarecimentos
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421]">
              Dúvidas Frequentes
            </h2>
            <p className="text-[#525C58] text-base md:text-lg mt-4">
              Respostas transparentes sobre o funcionamento da psicoterapia clínica.
            </p>
          </div>

          <div className="space-y-4">
            {faqList.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#2F453E]/12 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-editorial text-lg md:text-xl font-bold text-[#1C2421]">
                      {item.q}
                    </span>
                    <div className={`w-8 h-8 rounded-full bg-[#F1EDE4] flex items-center justify-center text-[#2F453E] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#2F453E] text-white' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-6 pb-6 text-[#525C58] text-sm md:text-base leading-relaxed border-t border-gray-100 pt-4">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1C2421] text-[#F9F7F3] pt-16 pb-12 border-t border-[#2F453E]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
            
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#B66E54] text-white flex items-center justify-center font-editorial text-lg font-bold">
                  HV
                </div>
                <div>
                  <span className="font-editorial text-lg font-bold block text-white">
                    Dra. Helena Vasconcelos
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#F1EDE4]/70 block">
                    Psicologia Clínica • CRP 06/148920
                  </span>
                </div>
              </div>
              <p className="text-sm text-[#F1EDE4]/70 leading-relaxed max-w-sm">
                Psicoterapia individual para adultos com escuta ética, confidencial e acolhedora. Atendimento online para todo o Brasil e presencial nos Jardins, São Paulo - SP.
              </p>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h4 className="font-editorial text-lg font-bold text-white">Navegação</h4>
              <ul className="space-y-2.5 text-sm text-[#F1EDE4]/80">
                <li><a href="#abordagem" className="hover:text-white transition-colors">Abordagem Terapêutica</a></li>
                <li><a href="#areas" className="hover:text-white transition-colors">Áreas de Cuidado</a></li>
                <li><a href="#sobre" className="hover:text-white transition-colors">Sobre a Profissional</a></li>
                <li><a href="#jornada" className="hover:text-white transition-colors">Jornada de Atendimento</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">Dúvidas Frequentes</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h4 className="font-editorial text-lg font-bold text-white">Contato & Localização</h4>
              <div className="space-y-3 text-sm text-[#F1EDE4]/80">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B66E54] shrink-0 mt-0.5" />
                  <span>Alameda dos Girassóis, 420 - Conj. 82<br />Jardins, São Paulo - SP</span>
                </p>
                <p className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#B66E54] shrink-0" />
                  <span>WhatsApp: (11) 99999-9999</span>
                </p>
                <p className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#B66E54] shrink-0" />
                  <span>Atendimento regulamentado pelo CFP</span>
                </p>
              </div>
            </div>

          </div>

          {/* Ethical Disclaimer & Copyright */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F1EDE4]/60">
            <p>
              © {new Date().getFullYear()} Dra. Helena Vasconcelos. Todos os direitos reservados. CRP 06/148920.
            </p>
            <p className="text-center md:text-right max-w-xl">
              Aviso ético: Este site possui caráter informativo e não substitui atendimento psiquiátrico ou de urgência. Em caso de crise emocional severa, ligue para o CVV (Centro de Valorização da Vida) pelo número 188.
            </p>
          </div>
        </div>
      </footer>

      {/* Booking Modal (Triggered by Navbar / Buttons) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative border border-[#2F453E]/20"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-[#1C2421] transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B66E54] block mb-1">Contato Direto</span>
                <h3 className="font-editorial text-2xl font-bold text-[#1C2421]">Agendar Conversa Inicial</h3>
                <p className="text-xs text-[#525C58] mt-1">
                  Vamos conversar sobre sua disponibilidade para iniciarmos o acompanhamento.
                </p>
              </div>

              <form onSubmit={handleWhatsAppRedirect} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#525C58] uppercase mb-1">Seu Nome</label>
                  <input
                    type="text"
                    required
                    placeholder="Digite seu nome"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full p-3.5 rounded-xl border border-gray-200 focus:border-[#2F453E] focus:ring-1 focus:ring-[#2F453E] outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#525C58] uppercase mb-1">Modalidade Desejada</label>
                  <select
                    value={modality}
                    onChange={(e) => setModality(e.target.value as any)}
                    className="w-full p-3.5 rounded-xl border border-gray-200 focus:border-[#2F453E] focus:ring-1 focus:ring-[#2F453E] outline-none text-sm bg-white"
                  >
                    <option value="online">Online (Videochamada)</option>
                    <option value="presencial">Presencial (Jardins - SP)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#525C58] uppercase mb-1">Período</label>
                  <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value as any)}
                    className="w-full p-3.5 rounded-xl border border-gray-200 focus:border-[#2F453E] focus:ring-1 focus:ring-[#2F453E] outline-none text-sm bg-white"
                  >
                    <option value="manha">Manhã (08h - 12h)</option>
                    <option value="tarde">Tarde (13h - 18h)</option>
                    <option value="noite">Noite (19h - 21h)</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#2F453E] hover:bg-[#22332E] text-white font-medium text-sm tracking-wide shadow transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar Mensagem via WhatsApp</span>
                  </button>
                </div>
              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
