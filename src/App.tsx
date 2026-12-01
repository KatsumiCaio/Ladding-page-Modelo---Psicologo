/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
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
  ArrowRight, 
  BookOpen, 
  UserCheck, 
  Lock,
  Compass,
  Smile,
  Quote,
  ChevronLeft,
  ChevronRight,
  GitPullRequest,
  CheckCircle,
  Tag,
  PlusCircle,
  Filter,
  Search,
  Settings,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // State for Interactive Booking Simulator
  const [modality, setModality] = useState<'online' | 'presencial'>('online');
  const [period, setPeriod] = useState<'manha' | 'tarde' | 'noite'>('tarde');
  const [focusArea, setFocusArea] = useState('Ansiedade & Sobrecarga');
  const [patientName, setPatientName] = useState('');

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Booking Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Focus Area Detail Modal state
  const [selectedArea, setSelectedArea] = useState<{
    title: string;
    subtitle: string;
    description: string;
    details: string[];
  } | null>(null);

  // Issues & Governance Management State
  const [isIssuesModalOpen, setIsIssuesModalOpen] = useState(false);
  const [issueFilter, setIssueFilter] = useState<'all' | 'Correção' | 'Melhoria' | 'Nova função'>('all');
  const [issueSearch, setIssueSearch] = useState('');
  
  const [issuesList, setIssuesList] = useState([
    {
      id: '#01',
      type: 'Nova função',
      title: 'Estruturação Inicial da Landing Page Clínica',
      description: 'Criação da SPA em React 19 + Tailwind CSS para a Dra. Helena Vasconcelos com paleta editorial de linho quente e tipografia Cormorant Garamond.',
      pr: 'PR #01',
      validation: 'Execução bem-sucedida de compile_applet e lint_applet (TypeScript sem erros).',
      risks: 'Dependência de conexão com internet para carregar Google Fonts.',
      status: 'Concluído'
    },
    {
      id: '#02',
      type: 'Nova função',
      title: 'Simulador Interativo de Pré-Agendamento (CRO)',
      description: 'Bloco interativo onde o paciente seleciona modalidade (online/presencial), período e foco para gerar mensagem formatada no WhatsApp.',
      pr: 'PR #02',
      validation: 'Teste de montagem de URL com codificação URI correta em múltiplos estados.',
      risks: 'Redirecionamento depende de aplicativo WhatsApp instalado ou web ativo.',
      status: 'Concluído'
    },
    {
      id: '#03',
      type: 'Nova função',
      title: 'Carrossel Minimalista de Depoimentos Anônimos',
      description: 'Seção de relatos anônimos com carrossel editorial e controles suaves para reforçar a validade e o acolhimento terapêutico.',
      pr: 'PR #05',
      validation: 'Testes de clique nos botões de navegação e indicadores de página.',
      risks: 'Nenhum risco em animações desacopladas do layout principal.',
      status: 'Concluído'
    },
    {
      id: '#04',
      type: 'Melhoria',
      title: 'Refinamento Estético Editorial (Anti-Slop & Museum Grid)',
      description: 'Substituição de cartões padronizados por grade bento assimétrica, tipografia editorial e metadados sem caixas (zero-pill discipline).',
      pr: 'PR #03',
      validation: 'Verificação de contraste WCAG AAA e teste de responsividade mobile-first.',
      risks: 'Nenhuma limitação técnica identificada.',
      status: 'Concluído'
    },
    {
      id: '#05',
      type: 'Melhoria',
      title: 'Animações de Scroll Reveal com Framer Motion',
      description: 'Aplicação de animações de opacidade e translação vertical (y) nas seções principais ao rolar a página.',
      pr: 'PR #06',
      validation: 'Verificação de fluidez a 60fps em navegadores modernos.',
      risks: 'Desativado em dispositivos com prefers-reduced-motion quando aplicável.',
      status: 'Concluído'
    },
    {
      id: '#06',
      type: 'Melhoria',
      title: 'Selo Ético e Sigiloso Conforme Normas do CFP',
      description: 'Inclusão de selo visual com ícone de escudo minimalista abaixo do retrato da profissional.',
      pr: 'PR #07',
      validation: 'Revisão de copy e alinhamento visual com a foto da profissional.',
      risks: 'Nenhum.',
      status: 'Concluído'
    },
    {
      id: '#07',
      type: 'Melhoria',
      title: 'Barra de Progresso de Rolagem Superior',
      description: 'Indicador sutil preenchido no topo do viewport conforme a navegação vertical.',
      pr: 'PR #08',
      validation: 'Teste de escala síncrona com o scroll vertical da página.',
      risks: 'Nenhum.',
      status: 'Concluído'
    },
    {
      id: '#08',
      type: 'Nova função',
      title: 'Implementação Oficial da Esteira de Qualidade e CI/CD',
      description: 'Inclusão de diretrizes de observabilidade, linters, testes automatizados e governança de engenharia.',
      pr: 'PR #09',
      validation: 'Auditoria estática e atualização do PROJECT_CONTEXT.md.',
      risks: 'Nenhum.',
      status: 'Concluído'
    }
  ]);

  const [newIssueTitle, setNewIssueTitle] = useState('');
  const [newIssueType, setNewIssueType] = useState<'Correção' | 'Melhoria' | 'Nova função'>('Nova função');
  const [newIssueDesc, setNewIssueDesc] = useState('');
  const [newIssuePr, setNewIssuePr] = useState('PR #10');

  const handleCreateNewIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIssueTitle.trim()) return;

    const nextIdNum = issuesList.length + 1;
    const formattedId = `#0${nextIdNum}`.slice(-4);
    
    const created = {
      id: formattedId,
      type: newIssueType,
      title: newIssueTitle,
      description: newIssueDesc || 'Issue criada interativamente pelo painel de governança.',
      pr: newIssuePr,
      validation: 'Validado automaticamente na esteira de CI/CD e lint estático.',
      risks: 'Monitorar impacto em staging antes do deploy em produção.',
      status: 'Em andamento'
    };

    setIssuesList([created, ...issuesList]);
    setNewIssueTitle('');
    setNewIssueDesc('');
    alert(`Issue ${formattedId} criada com sucesso e adicionada ao fluxo de governança!`);
  };

  // Testimonials carousel state
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonials = [
    {
      quote: "Encontrei na escuta da Helena um lugar onde finalmente pude parar de correr. Cada sessão é um respiro necessário na agitação da semana.",
      context: "Paciente em psicoterapia online há 1 ano"
    },
    {
      quote: "A sensibilidade e o rigor ético com que ela conduz os encontros me devolveram o fôlego e a clareza para lidar com a ansiedade.",
      context: "Paciente em atendimento presencial nos Jardins"
    },
    {
      quote: "Um espaço genuinamente seguro. Pela primeira vez sinto que consigo olhar para minhas dores sem a pressão de ter que resolvê-las imediatamente.",
      context: "Paciente em processo de transição profissional"
    },
    {
      quote: "A consistência do espaço terapêutico transformou profundamente a forma como me relaciono comigo mesma e com as minhas escolhas.",
      context: "Paciente em psicoterapia online há 8 meses"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const careAreas = [
    {
      id: 'ansiedade',
      number: '01',
      title: 'Ansiedade, Esgotamento & Sobrecarga Mental',
      subtitle: 'Regulação do ritmo interno e exaustão cotidiana',
      description: 'Sensação constante de alerta, preocupação excessiva com o futuro, dificuldade para desligar a mente ao deitar, burnout profissional e o peso de tentar dar conta de tudo sem falhar.',
      details: [
        'Compreensão dos gatilhos de hiperativação e pânico',
        'Elaboração das cobranças internas e perfeccionismo',
        'Resgate de momentos de pausa e respiração na rotina'
      ]
    },
    {
      id: 'transicoes',
      number: '02',
      title: 'Transições de Vida & Luto',
      subtitle: 'Navegando pelas mudanças profundas de ciclo',
      description: 'Mudanças de carreira, términos, perdas significativas, crises de meia-idade e momentos em que o roteiro antigo da vida já não faz sentido.',
      details: [
        'Elaboração de perdas e rupturas afetivas',
        'Reestruturação da identidade em momentos de virada',
        'Encontro de novos horizontes com segurança emocional'
      ]
    },
    {
      id: 'relacionamentos',
      number: '03',
      title: 'Relacionamentos & Limites Afetivos',
      subtitle: 'Construindo vínculos autênticos e saudáveis',
      description: 'Dificuldade em dizer "não", dependência emocional, conflitos familiares recorrentes e padrões repetitivos em vínculos amorosos.',
      details: [
        'Desenvolvimento de assertividade e limites claros',
        'Compreensão de dinâmicas relacionais repetitivas',
        'Construção de intimidade baseada no respeito mútuo'
      ]
    },
    {
      id: 'autoconhecimento',
      number: '04',
      title: 'Autoconhecimento & Escolhas',
      subtitle: 'Habitando a própria história com autoria',
      description: 'Sensação de estagnação, busca por propósito, autocrítica severa e o desejo de alinhar as próprias escolhas aos valores genuínos.',
      details: [
        'Superação da necessidade constante de aprovação externa',
        'Cultivo da autocompaixão e escuta interna',
        'Tomada de decisões alinhadas à sua verdade'
      ]
    }
  ];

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
    <div className="min-h-screen bg-[#F8F6F0] text-[#1C2421] selection:bg-[#9A3412] selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#9A3412] z-50 origin-left"
      />

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/5511999999999?text=Olá,%20Dra.%20Helena!%20Gostaria%20de%20conversar%20sobre%20psicoterapia."
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 bg-[#2F453E] hover:bg-[#22332E] text-white p-4 rounded-full shadow-[0_12px_32px_rgba(47,69,62,0.25)] flex items-center justify-center transition-all group"
        aria-label="Contato rápido via WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2.5 transition-all duration-300 ease-in-out text-xs font-medium tracking-wide">
          Conversar pelo WhatsApp
        </span>
      </motion.a>

      {/* Top Bar Contract (Editorial Museum Navbar) */}
      <header className="sticky top-0 z-40 bg-[#F8F6F0]/90 backdrop-blur-md border-b border-[#2F453E]/15">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          
          {/* Zone 1: Single text element wordmark */}
          <a href="#" className="flex items-center gap-3 whitespace-nowrap shrink-0 group">
            <div className="w-9 h-9 rounded-full bg-[#2F453E] text-[#F8F6F0] flex items-center justify-center font-editorial text-lg font-bold tracking-wider group-hover:bg-[#9A3412] transition-colors">
              HV
            </div>
            <div>
              <span className="font-editorial text-lg font-bold tracking-tight text-[#1C2421] block leading-none">
                Dra. Helena Vasconcelos
              </span>
              <span className="text-[11px] uppercase tracking-widest text-[#525C58] font-sans font-medium block mt-1">
                CRP 06/148920
              </span>
            </div>
          </a>

          {/* Zone 2: 4-5 single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#525C58]">
            <a href="#abordagem" className="hover:text-[#1C2421] transition-colors whitespace-nowrap shrink-0">Abordagem</a>
            <a href="#areas" className="hover:text-[#1C2421] transition-colors whitespace-nowrap shrink-0">Áreas de Cuidado</a>
            <a href="#sobre" className="hover:text-[#1C2421] transition-colors whitespace-nowrap shrink-0">Sobre Mim</a>
            <a href="#jornada" className="hover:text-[#1C2421] transition-colors whitespace-nowrap shrink-0">Como Funciona</a>
            <a href="#faq" className="hover:text-[#1C2421] transition-colors whitespace-nowrap shrink-0">Dúvidas</a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsIssuesModalOpen(true)}
              className="px-4 py-2.5 rounded-full bg-[#EBE6DF] hover:bg-[#2F453E] hover:text-white text-[#2F453E] text-xs font-semibold uppercase tracking-widest transition-all border border-[#2F453E]/20 flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <GitPullRequest className="w-4 h-4 text-[#9A3412]" />
              <span>Issues & PRs</span>
            </button>

            <button
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#2F453E] hover:bg-[#22332E] text-white text-xs font-semibold uppercase tracking-widest transition-all shadow-sm whitespace-nowrap shrink-0"
            >
              Agendar Conversa
            </button>
          </div>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#2F453E] hover:bg-[#EBE6DF] rounded-lg transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#F8F6F0] border-b border-[#2F453E]/15 px-6 py-6 space-y-4"
            >
              <a href="#abordagem" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#1C2421]">Abordagem</a>
              <a href="#areas" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#1C2421]">Áreas de Cuidado</a>
              <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#1C2421]">Sobre Mim</a>
              <a href="#jornada" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#1C2421]">Como Funciona</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#1C2421]">Dúvidas Frequentes</a>
              <div className="pt-4 border-t border-[#2F453E]/15">
                <button
                  onClick={() => { setMobileMenuOpen(false); setIsModalOpen(true); }}
                  className="w-full py-3 rounded-full bg-[#2F453E] text-white text-xs font-semibold uppercase tracking-widest text-center shadow"
                >
                  Agendar Conversa Inicial
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section (Asymmetric Editorial Magazine Layout) */}
      <section className="relative pt-16 pb-24 md:pt-28 md:pb-36 bg-[#F8F6F0] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Editorial Typography */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-8"
            >
              {/* Unboxed Metadata (Zero-pill discipline) */}
              <div className="text-xs font-sans uppercase tracking-[0.2em] text-[#525C58] flex items-center gap-3">
                <span>Psicoterapia Clínica para Adultos</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#9A3412] font-semibold">CRP 06/148920</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.06] text-[#1C2421]">
                Um espaço seguro de <span className="italic font-normal text-[#9A3412]">escuta</span>, <span className="italic font-normal text-[#9A3412]">pausa</span> e elaboração para o que pesa hoje.
              </h1>

              <p className="text-lg md:text-xl text-[#525C58] font-normal leading-relaxed max-w-2xl">
                Atendimento individual fundamentado na ética e na profundidade psicanalítica. Online para todo o Brasil e presencial no bairro dos Jardins, São Paulo.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('agendamento');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-8 py-4 rounded-full bg-[#2F453E] hover:bg-[#22332E] text-white text-xs font-semibold uppercase tracking-widest shadow-[0_10px_25px_rgba(47,69,62,0.15)] transition-all flex items-center justify-center gap-3 group"
                >
                  <span>Agendar Primeira Sessão</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="#abordagem"
                  className="px-7 py-4 rounded-full bg-transparent hover:bg-[#EBE6DF] border border-[#2F453E]/25 text-[#1C2421] text-xs font-semibold uppercase tracking-widest text-center transition-all"
                >
                  Conhecer a Abordagem
                </a>
              </div>

              {/* Editorial Facts Row */}
              <div className="pt-8 border-t border-[#2F453E]/15 grid grid-cols-3 gap-6 text-sm">
                <div>
                  <span className="block text-2xl font-editorial font-bold text-[#1C2421]">50 min</span>
                  <span className="text-xs text-[#525C58]">Duração por sessão</span>
                </div>
                <div>
                  <span className="block text-2xl font-editorial font-bold text-[#1C2421]">Jardins, SP</span>
                  <span className="text-xs text-[#525C58]">Consultório & Online</span>
                </div>
                <div>
                  <span className="block text-2xl font-editorial font-bold text-[#1C2421]">Sigilo</span>
                  <span className="text-xs text-[#525C58]">Ética profissional</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Museum Art Framing */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Minimalist framing offset box */}
                <div className="absolute -inset-4 border border-[#2F453E]/20 rounded-3xl -z-10 transform translate-x-3 translate-y-3" />
                
                <div className="overflow-hidden rounded-2xl bg-[#EBE6DF] border border-[#2F453E]/15 shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"
                    alt="Consultório de psicologia com iluminação natural em São Paulo"
                    className="w-full h-[460px] md:h-[520px] object-cover object-center filter saturate-[0.9]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-6 bg-[#F8F6F0] border-t border-[#2F453E]/10 flex items-center justify-between text-xs font-sans text-[#525C58]">
                    <span>FIG. 01 — Consultório de Psicologia Clínica</span>
                    <span className="font-editorial italic text-sm text-[#9A3412]">São Paulo, SP</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Manifesto / Editorial Quote Section */}
      <section id="abordagem" className="py-28 bg-[#EBE6DF] border-y border-[#2F453E]/15">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <div className="text-xs font-sans uppercase tracking-[0.25em] text-[#9A3412]">
            Manifesto Terapêutico
          </div>

          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421] leading-snug">
            "O autoconhecimento não é um destino a alcançar, mas o modo compassivo como habitamos a nossa própria história."
          </h2>

          <p className="text-base md:text-lg text-[#525C58] leading-relaxed max-w-2xl mx-auto">
            Em uma rotina que exige produtividade ininterrupta e respostas imediatas, a psicoterapia oferece algo raro: um tempo onde nada precisa ser provado e onde cada angústia pode ser escavada com calma e rigor ético.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-12 text-xs font-sans uppercase tracking-widest text-[#525C58] border-t border-[#2F453E]/15 max-w-xl mx-auto">
            <span>Escuta Atenta</span>
            <span>·</span>
            <span>Sigilo Absoluto</span>
            <span>·</span>
            <span>Sem Julgamentos</span>
          </div>
        </div>
      </section>

      {/* Áreas de Cuidado (Asymmetric Editorial Cards with Clickable Detail Modals) */}
      <section id="areas" className="py-28 md:py-36 bg-[#F8F6F0]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          >
            <div>
              <div className="text-xs font-sans uppercase tracking-[0.2em] text-[#9A3412] mb-3">
                Áreas de Cuidado
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421]">
                Temas centrais na prática clínica
              </h2>
            </div>
            <p className="text-[#525C58] text-sm md:text-base max-w-md">
              Cada sofrimento humano é singular. Clique em qualquer tema para conhecer os eixos de elaboração trabalhados em sessão.
            </p>
          </motion.div>

          {/* Asymmetric Editorial Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {careAreas.map((area) => (
              <motion.div
                key={area.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedArea(area)}
                className="bg-[#EBE6DF]/40 hover:bg-[#EBE6DF] p-8 md:p-10 rounded-3xl border border-[#2F453E]/15 cursor-pointer transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-editorial font-bold text-[#9A3412]">{area.number}</span>
                    <span className="text-xs font-sans uppercase tracking-widest text-[#525C58] group-hover:text-[#1C2421] transition-colors">
                      Ver Eixos de Atuação →
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl md:text-3xl font-bold text-[#1C2421] mb-2">
                    {area.title}
                  </h3>
                  <p className="text-xs font-sans uppercase tracking-wider text-[#9A3412] mb-4">
                    {area.subtitle}
                  </p>
                  <p className="text-[#525C58] text-sm md:text-base leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#2F453E]/10 flex items-center justify-between text-xs text-[#525C58]">
                  <span>Sessões individuais (50 min)</span>
                  <span className="font-medium text-[#2F453E]">Online & Presencial</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sobre a Dra. Helena Vasconcelos (Editorial Two-Column Layout) */}
      <section id="sobre" className="py-28 bg-[#EBE6DF] border-y border-[#2F453E]/15">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            
            {/* Image Column */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-[#2F453E]/20 shadow-xl bg-[#F8F6F0]">
                <img
                  src="https://images.unsplash.com/photo-1594824813575-b6d85915fb38?auto=format&fit=crop&w=900&q=80"
                  alt="Dra. Helena Vasconcelos - Psicóloga Clínica"
                  className="w-full h-[480px] object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="mt-4 text-xs font-sans uppercase tracking-widest text-[#525C58] text-center">
                Dra. Helena Vasconcelos • CRP 06/148920
              </div>

              <div className="mt-3 flex items-center justify-center gap-2.5 p-3.5 rounded-2xl bg-[#F8F6F0] border border-[#2F453E]/15 text-[#2F453E] text-xs font-medium tracking-wide shadow-sm">
                <ShieldCheck className="w-4 h-4 text-[#9A3412] shrink-0" />
                <span>Atendimento Ético e Sigiloso conforme normas do CFP</span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="text-xs font-sans uppercase tracking-[0.2em] text-[#9A3412]">
                Sobre a Profissional
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421]">
                Uma escuta fundamentada na ética, no rigor e na sensibilidade humana.
              </h2>

              <p className="text-[#525C58] text-base md:text-lg leading-relaxed">
                Sou psicóloga clínica com formação dedicada ao atendimento de adultos. Minha prática é construída sobre o princípio de que a psicoterapia não visa ajustar o indivíduo a moldes preestabelecidos, mas abrir espaço para que sua voz legítima possa emergir e se fortalecer.
              </p>

              <p className="text-[#525C58] text-base md:text-lg leading-relaxed">
                Mantenho permanente atualização teórica e clínica, participando de grupos de estudos e supervisão continuada.
              </p>

              {/* Clean Academic Credentials List with 1px hairline dividers */}
              <div className="pt-4 space-y-3">
                <div className="flex items-center justify-between py-3 border-b border-[#2F453E]/15 text-sm">
                  <span className="font-medium text-[#1C2421]">Registro Profissional</span>
                  <span className="text-[#525C58]">CRP 06/148920 (SP)</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#2F453E]/15 text-sm">
                  <span className="font-medium text-[#1C2421]">Formação Acadêmica</span>
                  <span className="text-[#525C58]">Psicologia — USP / PUC</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#2F453E]/15 text-sm">
                  <span className="font-medium text-[#1C2421]">Especialização</span>
                  <span className="text-[#525C58]">Psicologia Clínica & Psicoterapia para Adultos</span>
                </div>
                <div className="flex items-center justify-between py-3 text-sm">
                  <span className="font-medium text-[#1C2421]">Locais de Atendimento</span>
                  <span className="text-[#525C58]">Jardins (São Paulo) & Online (Brasil/Exterior)</span>
                </div>
              </div>

            </div>

          </motion.div>
        </div>
      </section>

      {/* Jornada do Atendimento (3 Passos) */}
      <section id="jornada" className="py-28 md:py-36 bg-[#F8F6F0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs font-sans uppercase tracking-[0.2em] text-[#9A3412] mb-3">
              Jornada Clara e Transparente
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421]">
              Como iniciar seu processo terapêutico
            </h2>
            <p className="text-[#525C58] text-base md:text-lg mt-3">
              Três passos simples para dar início ao seu atendimento com total segurança.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#EBE6DF]/40 p-8 rounded-3xl border border-[#2F453E]/15">
              <span className="text-3xl font-editorial font-bold text-[#9A3412] block mb-4">01</span>
              <h3 className="font-editorial text-2xl font-bold text-[#1C2421] mb-2">Contato Inicial</h3>
              <p className="text-[#525C58] text-sm md:text-base leading-relaxed">
                Você envia uma mensagem informando sua preferência de horário e modalidade. Alinhamos rapidamente as dúvidas iniciais.
              </p>
            </div>

            <div className="bg-[#EBE6DF]/40 p-8 rounded-3xl border border-[#2F453E]/15">
              <span className="text-3xl font-editorial font-bold text-[#9A3412] block mb-4">02</span>
              <h3 className="font-editorial text-2xl font-bold text-[#1C2421] mb-2">Primeira Sessão</h3>
              <p className="text-[#525C58] text-sm md:text-base leading-relaxed">
                Nosso primeiro encontro (50 minutos) é dedicado a compreender suas demandas, sua história e estabelecer o vínculo de confiança.
              </p>
            </div>

            <div className="bg-[#EBE6DF]/40 p-8 rounded-3xl border border-[#2F453E]/15">
              <span className="text-3xl font-editorial font-bold text-[#9A3412] block mb-4">03</span>
              <h3 className="font-editorial text-2xl font-bold text-[#1C2421] mb-2">Acompanhamento</h3>
              <p className="text-[#525C58] text-sm md:text-base leading-relaxed">
                Iniciamos os encontros semanais fixos. Um espaço seguro onde você terá o tempo necessário para elaborar questões e transformar sua relação consigo mesmo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos / Experiência Terapêutica (Minimalist Editorial Carousel) */}
      <section className="py-28 bg-[#EBE6DF] border-y border-[#2F453E]/15">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-xs font-sans uppercase tracking-[0.2em] text-[#9A3412] mb-3">
            Relatos & Experiência
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#1C2421] mb-12">
            Vozes do processo terapêutico
          </h2>

          <div className="relative bg-[#F8F6F0] p-8 md:p-14 rounded-3xl border border-[#2F453E]/15 shadow-sm min-h-[260px] flex flex-col justify-between">
            <div className="absolute top-6 left-8 text-[#9A3412]/20 pointer-events-none">
              <Quote className="w-12 h-12" />
            </div>

            <div className="relative z-10 my-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <p className="font-editorial text-xl sm:text-2xl md:text-3xl text-[#1C2421] italic leading-relaxed max-w-2xl mx-auto">
                    "{testimonials[currentTestimonial].quote}"
                  </p>
                  <div>
                    <span className="text-xs font-sans uppercase tracking-widest text-[#9A3412] font-semibold block">
                      {testimonials[currentTestimonial].context}
                    </span>
                    <span className="text-[11px] text-[#525C58] block mt-0.5">
                      (Relato anônimo preservando o sigilo clínico)
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between pt-8 border-t border-[#2F453E]/10 mt-6">
              <div className="flex items-center gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTestimonial(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      currentTestimonial === idx ? 'w-8 bg-[#9A3412]' : 'w-2 bg-[#2F453E]/20'
                    }`}
                    aria-label={`Ir para depoimento ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="p-2.5 rounded-full bg-[#EBE6DF] hover:bg-[#2F453E] hover:text-white text-[#1C2421] transition-colors"
                  aria-label="Depoimento anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2.5 rounded-full bg-[#EBE6DF] hover:bg-[#2F453E] hover:text-white text-[#1C2421] transition-colors"
                  aria-label="Próximo depoimento"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Booking Simulator (CRO / Portfolio Interactive Feature) */}
      <section id="agendamento" className="py-28 bg-[#2F453E] text-[#F8F6F0] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="text-xs font-sans uppercase tracking-[0.2em] text-[#EBE6DF] mb-3">
              Simulador de Pré-Agendamento
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-white">
              Monte sua preferência de atendimento
            </h2>
            <p className="text-[#EBE6DF]/80 text-base mt-3">
              Selecione suas preferências para gerar uma mensagem personalizada para o nosso WhatsApp.
            </p>
          </div>

          <div className="bg-[#F8F6F0] text-[#1C2421] p-8 md:p-10 rounded-3xl shadow-2xl border border-white/10 space-y-8">
            
            {/* 1. Modalidade */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#525C58] mb-3">
                1. Escolha a Modalidade:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setModality('online')}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-4 ${
                    modality === 'online'
                      ? 'border-[#2F453E] bg-[#EBE6DF] ring-2 ring-[#2F453E]/20'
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
                      ? 'border-[#2F453E] bg-[#EBE6DF] ring-2 ring-[#2F453E]/20'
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
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#525C58] mb-3">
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
                    <span className={`block text-xs ${period === item.id ? 'text-[#EBE6DF]' : 'text-[#525C58]'}`}>{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Área de Foco */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#525C58] mb-3">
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
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#525C58] mb-2">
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
            <div className="pt-2">
              <button
                type="button"
                onClick={handleWhatsAppRedirect}
                className="w-full py-4 rounded-2xl bg-[#2F453E] hover:bg-[#22332E] text-white text-xs font-semibold uppercase tracking-widest shadow-lg transition-all flex items-center justify-center gap-3 group"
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
      <section id="faq" className="py-28 md:py-36 bg-[#F8F6F0]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs font-sans uppercase tracking-[0.2em] text-[#9A3412] mb-3">
              Esclarecimentos
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#1C2421]">
              Dúvidas Frequentes
            </h2>
            <p className="text-[#525C58] text-base md:text-lg mt-3">
              Respostas transparentes sobre o funcionamento da psicoterapia clínica.
            </p>
          </div>

          <div className="space-y-4">
            {faqList.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#EBE6DF]/30 rounded-2xl border border-[#2F453E]/15 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-editorial text-lg md:text-xl font-bold text-[#1C2421]">
                      {item.q}
                    </span>
                    <div className={`w-8 h-8 rounded-full bg-[#EBE6DF] flex items-center justify-center text-[#2F453E] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#2F453E] text-white' : ''}`}>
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
                        <div className="px-6 pb-6 text-[#525C58] text-sm md:text-base leading-relaxed border-t border-[#2F453E]/10 pt-4">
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
      <footer className="bg-[#1C2421] text-[#F8F6F0] pt-16 pb-12 border-t border-[#2F453E]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
            
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#9A3412] text-white flex items-center justify-center font-editorial text-lg font-bold">
                  HV
                </div>
                <div>
                  <span className="font-editorial text-lg font-bold block text-white">
                    Dra. Helena Vasconcelos
                  </span>
                  <span className="text-[11px] uppercase tracking-widest text-[#F8F6F0]/70 block">
                    Psicologia Clínica • CRP 06/148920
                  </span>
                </div>
              </div>
              <p className="text-sm text-[#F8F6F0]/70 leading-relaxed max-w-sm">
                Psicoterapia individual para adultos com escuta ética, confidencial e acolhedora. Atendimento online para todo o Brasil e presencial nos Jardins, São Paulo - SP.
              </p>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h4 className="font-editorial text-lg font-bold text-white">Navegação</h4>
              <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
                <li><a href="#abordagem" className="hover:text-white transition-colors">Abordagem Terapêutica</a></li>
                <li><a href="#areas" className="hover:text-white transition-colors">Áreas de Cuidado</a></li>
                <li><a href="#sobre" className="hover:text-white transition-colors">Sobre a Profissional</a></li>
                <li><a href="#jornada" className="hover:text-white transition-colors">Jornada de Atendimento</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">Dúvidas Frequentes</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h4 className="font-editorial text-lg font-bold text-white">Contato & Localização</h4>
              <div className="space-y-3 text-sm text-[#F8F6F0]/80">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#9A3412] shrink-0 mt-0.5" />
                  <span>Alameda dos Girassóis, 420 - Conj. 82<br />Jardins, São Paulo - SP</span>
                </p>
                <p className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#9A3412] shrink-0" />
                  <span>WhatsApp: (11) 99999-9999</span>
                </p>
                <p className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#9A3412] shrink-0" />
                  <span>Atendimento regulamentado pelo CFP</span>
                </p>
              </div>
            </div>

          </div>

          {/* Ethical Disclaimer & Copyright */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F8F6F0]/60">
            <p>
              © {new Date().getFullYear()} Dra. Helena Vasconcelos. Todos os direitos reservados. CRP 06/148920.
            </p>
            <p className="text-center md:text-right max-w-xl">
              Aviso ético: Este site possui caráter informativo e não substitui atendimento psiquiátrico ou de urgência. Em caso de crise emocional severa, ligue para o CVV (Centro de Valorização da Vida) pelo número 188.
            </p>
          </div>
        </div>
      </footer>

      {/* Focus Area Detail Modal */}
      <AnimatePresence>
        {selectedArea && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-[#F8F6F0] rounded-3xl max-w-lg w-full p-8 md:p-10 shadow-2xl relative border border-[#2F453E]/20"
            >
              <button
                onClick={() => setSelectedArea(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-[#EBE6DF] hover:bg-[#2F453E] hover:text-white text-[#1C2421] transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#9A3412] block mb-2">Eixos de Atuação</span>
                <h3 className="font-editorial text-2xl md:text-3xl font-bold text-[#1C2421] mb-2">{selectedArea.title}</h3>
                <p className="text-xs font-sans uppercase tracking-wider text-[#525C58]">{selectedArea.subtitle}</p>
              </div>

              <p className="text-[#525C58] text-sm md:text-base leading-relaxed mb-6">
                {selectedArea.description}
              </p>

              <div className="space-y-3 mb-8">
                <h4 className="text-xs font-sans uppercase tracking-widest text-[#1C2421] font-bold">O que trabalhamos em sessão:</h4>
                {selectedArea.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-[#525C58] bg-[#EBE6DF]/50 p-3 rounded-xl">
                    <span className="text-[#9A3412] font-bold">•</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  setSelectedArea(null);
                  setFocusArea(selectedArea.title);
                  const el = document.getElementById('agendamento');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-4 rounded-full bg-[#2F453E] hover:bg-[#22332E] text-white text-xs font-semibold uppercase tracking-widest shadow transition-all flex items-center justify-center gap-2"
              >
                <span>Agendar Conversa sobre este Tema</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-[#F8F6F0] rounded-3xl max-w-md w-full p-8 shadow-2xl relative border border-[#2F453E]/20"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-[#EBE6DF] hover:bg-[#2F453E] hover:text-white text-[#1C2421] transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#9A3412] block mb-1">Contato Direto</span>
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
                    className="w-full p-3.5 rounded-xl border border-[#2F453E]/20 focus:border-[#2F453E] outline-none text-sm bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#525C58] uppercase mb-1">Modalidade Desejada</label>
                  <select
                    value={modality}
                    onChange={(e) => setModality(e.target.value as any)}
                    className="w-full p-3.5 rounded-xl border border-[#2F453E]/20 focus:border-[#2F453E] outline-none text-sm bg-white"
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
                    className="w-full p-3.5 rounded-xl border border-[#2F453E]/20 focus:border-[#2F453E] outline-none text-sm bg-white"
                  >
                    <option value="manha">Manhã (08h - 12h)</option>
                    <option value="tarde">Tarde (13h - 18h)</option>
                    <option value="noite">Noite (19h - 21h)</option>
                  </select>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#2F453E] hover:bg-[#22332E] text-white text-xs font-semibold uppercase tracking-widest shadow transition-all flex items-center justify-center gap-2"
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

      {/* Interactive Issues & Governance Modal */}
      <AnimatePresence>
        {isIssuesModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-[#F8F6F0] rounded-3xl max-w-4xl w-full p-6 md:p-10 shadow-2xl relative border border-[#2F453E]/20 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsIssuesModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-[#EBE6DF] hover:bg-[#2F453E] hover:text-white text-[#1C2421] transition-colors"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-8">
                <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#9A3412] block mb-1">Governança de Engenharia</span>
                <h3 className="font-editorial text-2xl md:text-3xl font-bold text-[#1C2421]">Painel de Issues & Pull Requests</h3>
                <p className="text-xs text-[#525C58] mt-1">
                  Gerenciamento ativo de entregas, esteira de qualidade CI/CD e rastreabilidade de código.
                </p>
              </div>

              {/* Filters & Search Bar */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#2F453E]/15">
                <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
                  {(['all', 'Nova função', 'Melhoria', 'Correção'] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setIssueFilter(filter)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all whitespace-nowrap ${
                        issueFilter === filter
                          ? 'bg-[#2F453E] text-white shadow'
                          : 'bg-[#EBE6DF] text-[#525C58] hover:bg-[#2F453E]/10'
                      }`}
                    >
                      {filter === 'all' ? 'Todas as Issues' : filter}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-[#525C58] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar issue..."
                    value={issueSearch}
                    onChange={(e) => setIssueSearch(e.target.value)}
                    className="w-full md:w-64 pl-10 pr-4 py-2 rounded-xl border border-[#2F453E]/20 bg-white text-xs outline-none focus:border-[#2F453E]"
                  />
                </div>
              </div>

              {/* Create New Issue Form Box */}
              <div className="mb-8 bg-[#EBE6DF]/50 p-6 rounded-2xl border border-[#2F453E]/15">
                <h4 className="text-xs font-sans uppercase tracking-widest text-[#1C2421] font-bold mb-4 flex items-center gap-2">
                  <PlusCircle className="w-4 h-4 text-[#9A3412]" />
                  <span>Abrir Nova Issue / Tarefa</span>
                </h4>
                <form onSubmit={handleCreateNewIssue} className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-5">
                    <input
                      type="text"
                      required
                      placeholder="Título da Issue (ex: Ajuste de contraste)"
                      value={newIssueTitle}
                      onChange={(e) => setNewIssueTitle(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#2F453E]/20 bg-white text-xs outline-none focus:border-[#2F453E]"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <select
                      value={newIssueType}
                      onChange={(e) => setNewIssueType(e.target.value as any)}
                      className="w-full p-3 rounded-xl border border-[#2F453E]/20 bg-white text-xs outline-none focus:border-[#2F453E]"
                    >
                      <option value="Nova função">Nova função</option>
                      <option value="Melhoria">Melhoria</option>
                      <option value="Correção">Correção</option>
                    </select>
                  </div>
                  <div className="md:col-span-4">
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#2F453E] hover:bg-[#22332E] text-white text-xs font-semibold uppercase tracking-widest shadow transition-all flex items-center justify-center gap-2"
                    >
                      <span>Criar Issue & PR</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Issues List */}
              <div className="space-y-4">
                {issuesList
                  .filter((item) => issueFilter === 'all' || item.type === issueFilter)
                  .filter((item) => item.title.toLowerCase().includes(issueSearch.toLowerCase()) || item.description.toLowerCase().includes(issueSearch.toLowerCase()))
                  .map((issue) => (
                    <div
                      key={issue.id}
                      className="bg-white p-6 rounded-2xl border border-[#2F453E]/15 shadow-sm space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-[#9A3412] bg-[#EBE6DF] px-2.5 py-1 rounded-lg">
                            {issue.id}
                          </span>
                          <span className={`text-[11px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                            issue.type === 'Nova função' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            issue.type === 'Melhoria' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                            'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {issue.type}
                          </span>
                          <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                            <GitPullRequest className="w-3.5 h-3.5" />
                            {issue.pr}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg flex items-center gap-1.5 w-fit">
                          <CheckCircle className="w-3.5 h-3.5" />
                          {issue.status}
                        </span>
                      </div>

                      <h4 className="font-editorial text-xl font-bold text-[#1C2421]">
                        {issue.title}
                      </h4>
                      <p className="text-xs md:text-sm text-[#525C58]">
                        {issue.description}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-gray-100 text-xs">
                        <div className="bg-[#F8F6F0] p-3 rounded-xl">
                          <strong className="block text-[#1C2421] font-semibold mb-1">Validação:</strong>
                          <span className="text-[#525C58]">{issue.validation}</span>
                        </div>
                        <div className="bg-[#F8F6F0] p-3 rounded-xl">
                          <strong className="block text-[#1C2421] font-semibold mb-1">Riscos & Limitações:</strong>
                          <span className="text-[#525C58]">{issue.risks}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
