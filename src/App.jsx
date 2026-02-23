import React, { useState, useEffect, useRef } from 'react';
import {
  Scale,
  ShieldCheck,
  Users,
  Building2,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Award,
  CheckCircle2,
  Menu,
  X,
  MessageCircle,
  Calendar,
  ArrowUpRight,
  Send,
  ChevronDown
} from 'lucide-react';

const AREAS = [
  {
    id: 'consumidor',
    title: 'Consumidor & Bancário',
    icon: <ShieldCheck size={32} strokeWidth={1.5} />,
    desc: 'Ninguém merece ser prejudicado por cobranças abusivas, contratos injustos ou práticas ilícitas de bancos e empresas. Estamos ao seu lado para recuperar o que é seu por direito.'
  },
  {
    id: 'familia',
    title: 'Direito de Família',
    icon: <Users size={32} strokeWidth={1.5} />,
    desc: 'Momentos difíceis pedem amparo jurídico qualificado e humano. Atuamos em divórcios, guarda de filhos, pensão alimentícia e reconhecimento de paternidade com discrição e cuidado.'
  },
  {
    id: 'sucessorio',
    title: 'Direito Sucessório',
    icon: <Scale size={32} strokeWidth={1.5} />,
    desc: 'Planejar a herança é um ato de amor pela família. Orientamos inventários, testamentos e planejamento sucessório para que seu patrimônio chegue a quem você ama com segurança e tranquilidade.'
  }
];

const BLOG_POSTS = [
  { 
    title: 'Planeamento Sucessório 2024: O que mudou?',
    category: 'Sucessões',
    date: '15 Fev, 2024', 
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80' 
  },
  { 
    title: 'Compliance: Proteção para médias empresas',
    category: 'Empresarial',
    date: '10 Fev, 2024', 
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80' 
  },
  { 
    title: 'Juros Bancários: Novas decisões do Tribunal',
    category: 'Bancário',
    date: '05 Fev, 2024', 
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80' 
  }
];

function Animate({ children, className = '', delay = 0, direction = 'up' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const initial = { up: 'translateY(30px)', left: 'translateX(-40px)', right: 'translateX(40px)' }[direction];

  return (
    <div ref={ref} className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : initial,
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >{children}</div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isLightSection, setIsLightSection] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [formState, setFormState] = useState('idle'); // 'idle' | 'loading' | 'success'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const headerBottom = 80;
      const lightIds = ['sobre', 'contato'];
      const overLight = lightIds.some(id => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= headerBottom && rect.bottom > 0;
      });
      setIsLightSection(overLight);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (formState !== 'success') return;
    const timer = setTimeout(() => setFormState('idle'), 6000);
    return () => clearTimeout(timer);
  }, [formState]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.subject || !formData.message.trim()) return;
    setFormState('loading');
    setTimeout(() => {
      const waText = encodeURIComponent(
        `Olá! Gostaria de agendar uma consulta.\n\n` +
        `*Nome:* ${formData.name}\n` +
        `*E-mail:* ${formData.email}\n` +
        `*WhatsApp:* ${formData.phone}\n` +
        `*Assunto:* ${formData.subject}\n` +
        `*Mensagem:* ${formData.message}`
      );
      window.open(`https://wa.me/558195580974?text=${waText}`, '_blank');

      const mailSubject = encodeURIComponent(`[${formData.subject}] - ${formData.name}`);
      const mailBody = encodeURIComponent(
        `Nome: ${formData.name}\nE-mail: ${formData.email}\nTelefone: ${formData.phone}\nAssunto: ${formData.subject}\n\nMensagem:\n${formData.message}`
      );
      window.open(`mailto:contato@advocaciajsb.com.br?subject=${mailSubject}&body=${mailBody}`, '_blank');

      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setFormState('success');
    }, 600);
  };

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 90;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const Header = () => (
    <header className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
      isLightSection
        ? 'bg-white/95 backdrop-blur-lg shadow-md py-3 border-b border-emerald-100'
        : scrolled
          ? 'bg-emerald-950/98 backdrop-blur-lg shadow-2xl py-3 border-b border-emerald-900/50'
          : 'bg-gradient-to-b from-emerald-950/80 to-transparent py-8'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
          <div className="bg-emerald-700 p-2.5 rounded-xl text-white shadow-lg group-hover:scale-105 transition-transform">
            <Scale size={24} />
          </div>
          <div className="flex flex-col">
            <h1 className={`font-serif font-bold text-lg md:text-xl leading-none uppercase tracking-tight transition-colors duration-500 ${isLightSection ? 'text-emerald-950' : 'text-white'}`}>
              JSB <span className="text-emerald-600">Advocacia</span>
            </h1>
            <p className={`text-[9px] uppercase tracking-[0.3em] font-black mt-1 transition-colors duration-500 ${isLightSection ? 'text-emerald-700/70' : 'text-emerald-500/80'}`}>
              Desde 2010
            </p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-10">
          {[
            { label: 'Início', target: 'home' },
            { label: 'Sobre', target: 'sobre' },
            { label: 'Áreas', target: 'areas' },
            { label: 'Contato', target: 'contato' }
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.target)}
              className={`relative text-[11px] font-black uppercase tracking-[0.2em] transition-colors duration-500 group ${isLightSection ? 'text-emerald-800/70 hover:text-emerald-950' : 'text-white/70 hover:text-white'}`}
            >
              {item.label}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
            </button>
          ))}
          <a
            href="https://wa.me/558195580974?text=Ol%C3%A1!%20tudo%20bem%3F" target="_blank" rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-7 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest transition-all shadow-lg inline-block"
          >
            Fale Conosco
          </a>
        </nav>

        <button className={`lg:hidden p-2 transition-colors duration-500 ${isLightSection ? 'text-emerald-950' : 'text-white'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-emerald-950 border-t border-emerald-900 p-8 flex flex-col gap-6 shadow-2xl lg:hidden animate-in slide-in-from-top duration-500">
           <button onClick={() => scrollToSection('home')} className="text-left font-bold text-white uppercase text-sm border-b border-emerald-900 pb-2">Início</button>
           <button onClick={() => scrollToSection('sobre')} className="text-left font-bold text-white uppercase text-sm border-b border-emerald-900 pb-2">Quem Somos</button>
           <button onClick={() => scrollToSection('areas')} className="text-left font-bold text-white uppercase text-sm border-b border-emerald-900 pb-2">Áreas de Atuação</button>
           <button onClick={() => scrollToSection('contato')} className="bg-emerald-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest">Falar com um Advogado</button>
        </div>
      )}
    </header>
  );

  return (
    <div className="bg-slate-50 min-h-screen overflow-x-hidden font-sans text-emerald-950">
      <Header />
      
      <main>
        {/* HOME SECTION*/}
        <section id="home" className="relative min-h-[90vh] flex items-center bg-emerald-950 pt-28 pb-20 md:pt-40 md:pb-40 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <video
              src="/img/mar.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-emerald-950/50 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10 text-white">
            <div className="max-w-4xl animate-in fade-in slide-in-from-bottom duration-1000">
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-serif font-bold mb-8 md:mb-10 leading-[0.95] tracking-tighter">
                Seu direito, nossa causa.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-100 italic">Protegemos o que mais importa.</span>
              </h2>
              <p className="text-lg md:text-xl text-emerald-100/60 mb-14 max-w-2xl leading-relaxed font-light">
                Da proteção ao consumidor ao planejamento sucessório, somos o escritório que trata cada caso com a atenção e dedicação que ele merece.
              </p>
              <div className="flex flex-wrap gap-6 mb-10">
                <button onClick={() => scrollToSection('areas')} className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all shadow-xl hover:-translate-y-1">Como Podemos Ajudar</button>
                <button onClick={() => scrollToSection('contato')} className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all">Falar com um Advogado</button>
              </div>
            </div>
          </div>
        </section>

        {/* SOBRE NÓS SECTION */}
        <section id="sobre" className="py-20 md:py-40 bg-white">
          <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <Animate direction="left" className="relative">
              <img
                src="/img/escritorio.jpg"
                className="rounded-[3rem] shadow-2xl relative z-10 aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Escritório"
              />
              <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-emerald-950 text-white p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl z-20 border border-emerald-800">
                <p className="text-5xl font-serif font-bold text-emerald-400 mb-2">16</p>
                <p className="text-[10px] uppercase tracking-widest font-black text-white/40 leading-tight">Anos de <br />Experiência</p>
              </div>
            </Animate>
            <div>
              <Animate>
                <p className="text-emerald-600 font-black uppercase tracking-[0.3em] text-[10px] mb-6">Quem Somos</p>
              </Animate>
              <Animate delay={100}>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-emerald-950 mb-8 md:mb-10 leading-tight tracking-tight">Advogados que ouvem <span className="italic font-light">antes de agir.</span></h2>
              </Animate>
              <Animate delay={200}>
                <p className="text-xl text-emerald-800/70 mb-10 leading-relaxed font-light italic">"Cada caso é único. Cada cliente merece atenção individual, estratégia sob medida e um advogado que realmente se importa com o seu resultado."</p>
              </Animate>
              <Animate delay={300}>
                <p className="text-lg text-emerald-800/60 mb-12 leading-relaxed">Com sede em Recife e atuação em todo Pernambuco, o JSB Advocacia nasceu da crença de que o Direito deve servir às pessoas. Ao longo de 16 anos, construímos nossa reputação sobre escuta ativa, transparência e resultados concretos.</p>
              </Animate>
              <div className="grid sm:grid-cols-2 gap-10 mt-12">
                <Animate delay={300}>
                  <div className="flex items-start gap-4">
                    <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                    <div>
                      <h4 className="font-bold text-emerald-950 mb-1">Atendimento Direto com o Advogado</h4>
                      <p className="text-xs text-emerald-800/50">Você fala diretamente com o profissional responsável pelo seu caso, sem intermediários.</p>
                    </div>
                  </div>
                </Animate>
                <Animate delay={450}>
                  <div className="flex items-start gap-4">
                    <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                    <div>
                      <h4 className="font-bold text-emerald-950 mb-1">Transparência em Cada Etapa</h4>
                      <p className="text-xs text-emerald-800/50">Mantemos você informado sobre o andamento do processo em linguagem clara e acessível.</p>
                    </div>
                  </div>
                </Animate>
              </div>
            </div>
          </div>
        </section>

        {/* ÁREAS SECTION */}
        <section id="areas" className="py-20 md:py-40 bg-emerald-950 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-900/10 -skew-x-12 translate-x-1/2"></div>
          <Animate className="container mx-auto px-6 relative z-10 text-center mb-12 md:mb-24">
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-tighter">Como podemos <span className="italic font-light">te ajudar?</span></h2>
            <p className="text-emerald-300/60 max-w-xl mx-auto text-base font-light">Atuamos nas áreas que mais impactam a vida das pessoas.</p>
            <div className="w-20 h-1 bg-emerald-500 mx-auto mt-8"></div>
          </Animate>

          <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 relative z-10">
            {AREAS.map((area, index) => (
              <Animate key={area.id} delay={index * 150}>
                <div className="p-8 lg:p-12 bg-emerald-900/20 border border-emerald-800/40 rounded-[2rem] lg:rounded-[3rem] hover:bg-emerald-800/40 transition-all group hover:-translate-y-2">
                  <div className="text-emerald-400 mb-10 group-hover:scale-110 transition-transform duration-500">{area.icon}</div>
                  <h3 className="text-2xl font-bold mb-6 text-white font-serif tracking-tight">{area.title}</h3>
                  <p className="text-emerald-100/40 leading-relaxed text-sm">{area.desc}</p>
                </div>
              </Animate>
            ))}
          </div>
        </section>

        {/* CONTATO SECTION */}
        <section id="contato" className="py-20 md:py-40 bg-slate-50 border-t border-emerald-100">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
              <div>
                <Animate direction="left">
                  <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-emerald-950 mb-8 md:mb-10 tracking-tighter">Estamos prontos<br /><span className="italic font-light">para te ouvir.</span></h2>
                  <p className="text-xl text-emerald-800/60 mb-12 font-light">Entre em contato para uma primeira conversa. Sem compromisso, sem julgamentos — apenas escuta e orientação profissional.</p>
                </Animate>
                <div className="space-y-6">
                  <Animate direction="left" delay={100}>
                    <div className="flex items-center gap-6">
                      <div className="bg-emerald-950 p-4 rounded-full text-white shadow-xl"><Phone size={24} /></div>
                      <p className="text-xl font-bold text-emerald-950">(81) 9558-0974</p>
                    </div>
                  </Animate>
                  <Animate direction="left" delay={200}>
                    <div className="flex items-center gap-6">
                      <div className="bg-emerald-950 p-4 rounded-full text-white shadow-xl"><Phone size={24} /></div>
                      <p className="text-xl font-bold text-emerald-950">(81) 99900-6898</p>
                    </div>
                  </Animate>
                  <Animate direction="left" delay={300}>
                    <div className="flex items-center gap-6">
                      <div className="bg-emerald-950 p-4 rounded-full text-white shadow-xl shrink-0"><Mail size={24} /></div>
                      <p className="text-base md:text-xl font-bold text-emerald-950 break-all">contato@advocaciajsb.com.br</p>
                    </div>
                  </Animate>
                </div>
              </div>

              <Animate direction="right">
              <form onSubmit={handleSubmit} className="bg-emerald-950 p-10 md:p-14 rounded-[4rem] text-white shadow-2xl relative overflow-hidden border border-emerald-800">
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <input
                      type="text"
                      placeholder="Nome completo"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-emerald-900/50 border border-emerald-800/50 p-5 rounded-2xl text-white outline-none focus:border-emerald-500 transition-all placeholder:text-white/20 text-sm"
                    />
                    <input
                      type="email"
                      placeholder="Seu e-mail"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-emerald-900/50 border border-emerald-800/50 p-5 rounded-2xl text-white outline-none focus:border-emerald-500 transition-all placeholder:text-white/20 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <input
                      type="text"
                      placeholder="Seu WhatsApp"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-emerald-900/50 border border-emerald-800/50 p-5 rounded-2xl text-white outline-none focus:border-emerald-500 transition-all placeholder:text-white/20 text-sm"
                    />
                    <div className="relative">
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                        className="w-full bg-emerald-900/50 border border-emerald-800/50 p-5 rounded-2xl text-white outline-none focus:border-emerald-500 transition-all appearance-none cursor-pointer text-sm"
                        style={{ colorScheme: 'dark' }}
                      >
                        <option value="" disabled className="bg-emerald-950">Selecione o assunto...</option>
                        <option value="Consumidor & Bancário" className="bg-emerald-950">Consumidor &amp; Bancário</option>
                        <option value="Direito de Família" className="bg-emerald-950">Direito de Família</option>
                        <option value="Direito Sucessório" className="bg-emerald-950">Direito Sucessório</option>
                        <option value="Outro" className="bg-emerald-950">Outro</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                    </div>
                  </div>
                  <textarea
                    placeholder="Conte brevemente sobre o seu caso"
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full bg-emerald-900/50 border border-emerald-800/50 p-5 rounded-2xl text-white h-36 outline-none focus:border-emerald-500 resize-none transition-all placeholder:text-white/20 text-sm"
                  ></textarea>
                  <button
                    type="submit"
                    disabled={formState === 'loading'}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black py-6 rounded-2xl text-[11px] uppercase tracking-widest shadow-lg transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {formState === 'loading' ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Enviar via WhatsApp
                      </>
                    )}
                  </button>
                </div>
              </form>
              </Animate>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="bg-emerald-950 py-16 border-t border-emerald-900/50 text-emerald-200/20">
        <Animate className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-6">
               <Scale size={32} className="text-emerald-500" />
               <span className="font-serif font-bold text-2xl text-white">JSB</span>
            </div>
            <p className="text-xs max-w-xs">Há 16 anos, defendendo os direitos de pessoas e famílias em Pernambuco com dedicação e transparência.</p>
          </div>
          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-[9px] mb-6">Localização</h4>
            <p className="text-xs italic">Av. República do Líbano, 251 - Torre 3 - Pina, Recife - PE, 51110-160<br />Recife - PE</p>
          </div>
          <div className="lg:text-right col-span-2">
            <div className="inline-block p-4 bg-emerald-900/30 rounded-xl border border-emerald-800 mb-6">
               <p className="text-white font-black text-[9px] uppercase tracking-widest">OAB/PE 40.173</p>
            </div>
            <p className="text-[10px] uppercase tracking-widest font-black text-white/30">© 2026 JSB Advocacia. Todos os direitos reservados.</p>
          </div>
        </Animate>
      </footer>

      {formState === 'success' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
          <div style={{ animation: 'fadeInUp 0.4s ease both' }} className="bg-emerald-950 border border-emerald-800 rounded-[3rem] p-12 md:p-16 max-w-md w-full text-center shadow-2xl">
            <svg viewBox="0 0 80 80" className="w-24 h-24 mx-auto mb-8">
              <circle
                cx="40" cy="40" r="36"
                fill="none" stroke="#34d399" strokeWidth="4"
                strokeDasharray="226" strokeDashoffset="226"
                style={{ animation: 'drawCircle 0.6s ease forwards' }}
              />
              <polyline
                points="24,42 35,53 56,30"
                fill="none" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="50" strokeDashoffset="50"
                style={{ animation: 'drawCheck 0.4s 0.5s ease forwards' }}
              />
            </svg>
            <h3 className="text-3xl font-serif font-bold text-white mb-4">Mensagem enviada!</h3>
            <p className="text-emerald-300/70 mb-10 font-light leading-relaxed">Em breve um advogado entrará em contato com você.</p>
            <button
              onClick={() => setFormState('idle')}
              className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black px-10 py-4 rounded-2xl text-[11px] uppercase tracking-widest transition-all active:scale-95"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { display: flex; width: max-content; animation: marquee 35s linear infinite; }
        .animate-marquee:hover { animation-play-state: paused; }
        html { scroll-behavior: smooth; }
        @keyframes drawCircle { to { stroke-dashoffset: 0; } }
        @keyframes drawCheck  { to { stroke-dashoffset: 0; } }
        @keyframes fadeInUp   { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
      `}</style>
      
      <a
        href="https://wa.me/558195580974?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20um%20advogado." target="_blank" rel="noopener noreferrer"
        className="fixed bottom-10 right-10 bg-emerald-500 text-emerald-950 p-6 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform z-50"
      >
     <MessageCircle size={36} />
     </a>
    </div>
  );
}