import React, { useState, useEffect } from 'react';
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
  ArrowUpRight
} from 'lucide-react';

const AREAS = [
  {
    id: 'bancario',
    title: 'Direito Bancário',
    icon: <Scale size={32} strokeWidth={1.5} />,
    desc: 'Juros Abusivos, Execução de Título e defesas contra abusos do sistema financeiro.'
  },
  {
    id: 'consumidor',
    title: 'Direito do Consumidor',
    icon: <ShieldCheck size={32} strokeWidth={1.5} />,
    desc: 'Proteção patrimonial e reparação de danos em relações de consumo de alto valor.'
  },
  {
    id: 'familia',
    title: 'Família & Sucessões',
    icon: <Users size={32} strokeWidth={1.5} />,
    desc: 'Planejamento sucessório e resolução de conflitos familiares com máxima discrição e humanismo.'
  },
  {
    id: 'empresarial',
    title: 'Assessoria Empresarial',
    icon: <Building2 size={32} strokeWidth={1.5} />,
    desc: 'Suporte jurídico contínuo com valor mensal fixo, garantindo prevenção de riscos, atuação nas demandas da empresa e segurança para decisões estratégicas, sem cobranças adicionais.'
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

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header className={`fixed top-0 w-full z-[100] transition-all duration-700 ${
      scrolled 
      ? 'bg-emerald-950/98 backdrop-blur-lg shadow-2xl py-3 border-b border-emerald-900/50' 
      : 'bg-transparent py-8'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
          <div className="bg-emerald-700 p-2.5 rounded-xl text-white shadow-lg group-hover:scale-105 transition-transform">
            <Scale size={24} />
          </div>
          <div className="flex flex-col">
            <h1 className="font-serif font-bold text-lg md:text-xl text-white leading-none uppercase tracking-tight">
              JSB <span className="text-emerald-400">Advocacia</span>
            </h1>
            <p className="text-[9px] uppercase tracking-[0.3em] font-black text-emerald-500/80 mt-1">
              Desde 2010
            </p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-10">
          {[
            { label: 'Início', target: 'home' },
            { label: 'Sobre', target: 'sobre' },
            { label: 'Áreas', target: 'areas' },
            { label: 'Contacto', target: 'contato' }
          ].map((item) => (
            <button 
              key={item.label} 
              onClick={() => scrollToSection(item.target)}
              className="relative text-[11px] font-black uppercase tracking-[0.2em] text-white/70 hover:text-white transition-colors group"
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

        <button className="lg:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-emerald-950 border-t border-emerald-900 p-8 flex flex-col gap-6 shadow-2xl lg:hidden animate-in slide-in-from-top duration-500">
           <button onClick={() => scrollToSection('home')} className="text-left font-bold text-white uppercase text-sm border-b border-emerald-900 pb-2">Início</button>
           <button onClick={() => scrollToSection('sobre')} className="text-left font-bold text-white uppercase text-sm border-b border-emerald-900 pb-2">Sobre Nós</button>
           <button onClick={() => scrollToSection('areas')} className="text-left font-bold text-white uppercase text-sm border-b border-emerald-900 pb-2">Especialidades</button>
           <button onClick={() => scrollToSection('blog')} className="text-left font-bold text-white uppercase text-sm border-b border-emerald-900 pb-2">Informativo</button>
           <button onClick={() => scrollToSection('contato')} className="bg-emerald-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest">Falar com Advogado</button>
        </div>
      )}
    </header>
  );

  return (
    <div className="bg-slate-50 min-h-screen overflow-x-hidden font-sans text-emerald-950">
      <Header />
      
      <main>
        {/* HOME SECTION*/}
        <section id="home" className="relative min-h-[90vh] flex items-center bg-emerald-950 pt-40 pb-40 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80" 
              className="w-full h-full object-cover opacity-25 grayscale-[20%]"
              alt="Background"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/70 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10 text-white">
            <div className="max-w-4xl animate-in fade-in slide-in-from-bottom duration-1000">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-emerald-400/5 border border-emerald-400/20 text-emerald-400 mb-10">
                <Award size={18} />
                <span className="uppercase tracking-[0.3em] font-black text-[10px]">Autoridade Jurídica há 16 anos</span>
              </div>
              <h2 className="text-6xl md:text-8xl xl:text-9xl font-serif font-bold mb-10 leading-[0.95] tracking-tighter">
                Compromisso com Excelência<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-100 italic">e Segurança Jurídica.</span>
              </h2>
              <p className="text-lg md:text-xl text-emerald-100/60 mb-14 max-w-2xl leading-relaxed font-light">
                Soluções jurídicas estruturadas para empresas e clientes que exigem precisão técnica, postura firme e excelência em cada decisão.
              </p>
              <div className="flex flex-wrap gap-6 mb-10">
                <button onClick={() => scrollToSection('areas')} className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all shadow-xl hover:-translate-y-1">Nossas Áreas</button>
                <button onClick={() => scrollToSection('sobre')} className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all">Nossa História</button>
              </div>
            </div>
          </div>
        </section>

        {/* SOBRE NÓS SECTION */}
        <section id="sobre" className="py-40 bg-white">
          <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <img 
                src="img/escritorio.jpg" 
                className="rounded-[3rem] shadow-2xl relative z-10 aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                alt="Escritório" 
              />
              <div className="absolute -bottom-10 -right-10 bg-emerald-950 text-white p-12 rounded-[2.5rem] shadow-2xl z-20 border border-emerald-800">
                <p className="text-5xl font-serif font-bold text-emerald-400 mb-2">16</p>
                <p className="text-[10px] uppercase tracking-widest font-black text-white/40 leading-tight">Anos de <br />Experiência</p>
              </div>
            </div>
            <div>
              <p className="text-emerald-600 font-black uppercase tracking-[0.3em] text-[10px] mb-6">Manifesto JSB</p>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-emerald-950 mb-10 leading-tight tracking-tight">Compromisso com a <span className="italic font-light">Integridade.</span></h2>
              <p className="text-xl text-emerald-800/70 mb-10 leading-relaxed font-light italic">"Soluções jurídicas estruturadas com rigor técnico, análise minuciosa e atuação segura em cenários desafiadores."</p>
              <p className="text-lg text-emerald-800/60 mb-12 leading-relaxed">Estratégia jurídica sólida, prevenção de riscos e soluções estruturadas para garantir estabilidade e crescimento.</p>
              <div className="grid sm:grid-cols-2 gap-10 mt-12">
                <div className="flex items-start gap-4">
                  <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-emerald-950 mb-1">Atendimento Estratégico Personalizado</h4>
                    <p className="text-xs text-emerald-800/50">Consultoria direta com o Advogado.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-emerald-950 mb-1">Confidencialidade Rigorosa</h4>
                    <p className="text-xs text-emerald-800/50">Proteção integral das informações e total segurança no tratamento de dados sensíveis.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ÁREAS SECTION */}
        <section id="areas" className="py-40 bg-emerald-950 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-900/10 -skew-x-12 translate-x-1/2"></div>
          <div className="container mx-auto px-6 relative z-10 text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 tracking-tighter italic">Expertise.</h2>
            <div className="w-20 h-1 bg-emerald-500 mx-auto"></div>
          </div>
          
          <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {AREAS.map(area => (
              <div key={area.id} className="p-12 bg-emerald-900/20 border border-emerald-800/40 rounded-[3rem] hover:bg-emerald-800/40 transition-all group hover:-translate-y-2">
                <div className="text-emerald-400 mb-10 group-hover:scale-110 transition-transform duration-500">{area.icon}</div>
                <h3 className="text-2xl font-bold mb-6 text-white font-serif tracking-tight">{area.title}</h3>
                <p className="text-emerald-100/40 leading-relaxed text-sm">{area.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTATO SECTION */}
        <section id="contato" className="py-40 bg-slate-50 border-t border-emerald-100">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-24">
              <div>
                <h2 className="text-5xl md:text-7xl font-serif font-bold text-emerald-950 mb-10 tracking-tighter">Contato <br />Privado.</h2>
                <p className="text-xl text-emerald-800/60 mb-12 font-light">Análise confidencial em regime de urgência para casos de alta complexidade.</p>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="bg-emerald-950 p-4 rounded-full text-white shadow-xl"><Phone size={24} /></div>
                    <p className="text-xl font-bold text-emerald-950">(81) 9558-0974</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="bg-emerald-950 p-4 rounded-full text-white shadow-xl"><Phone size={24} /></div>
                    <p className="text-xl font-bold text-emerald-950">(81) 99900-6898</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="bg-emerald-950 p-4 rounded-full text-white shadow-xl"><Mail size={24} /></div>
                    <p className="text-xl font-bold text-emerald-950">contato@jsbadvocacia.com.br</p>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-950 p-10 md:p-14 rounded-[4rem] text-white shadow-2xl relative overflow-hidden border border-emerald-800">
                <div className="space-y-6">
                  <input type="text" placeholder="Nome Completo" className="w-full bg-emerald-900/50 border border-emerald-800/50 p-6 rounded-2xl text-white outline-none focus:border-emerald-500 transition-all placeholder:text-white/20" />
                  <input type="text" placeholder="WhatsApp" className="w-full bg-emerald-900/50 border border-emerald-800/50 p-6 rounded-2xl text-white outline-none focus:border-emerald-500 transition-all placeholder:text-white/20" />
                  <textarea placeholder="Resumo do Caso" className="w-full bg-emerald-900/50 border border-emerald-800/50 p-6 rounded-2xl text-white h-40 outline-none focus:border-emerald-500 resize-none transition-all placeholder:text-white/20"></textarea>
                  <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black py-6 rounded-2xl text-[11px] uppercase tracking-widest shadow-lg transition-all active:scale-95">Solicitar Análise</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="bg-emerald-950 py-16 border-t border-emerald-900/50 text-emerald-200/20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-6">
               <Scale size={32} className="text-emerald-500" />
               <span className="font-serif font-bold text-2xl text-white">JSB</span>
            </div>
            <p className="text-xs max-w-xs">Excelência jurídica há 16 anos, focada na proteção do património familiar e empresarial.</p>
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
        </div>
      </footer>

      <style>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { display: flex; width: max-content; animation: marquee 35s linear infinite; }
        .animate-marquee:hover { animation-play-state: paused; }
        html { scroll-behavior: smooth; }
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