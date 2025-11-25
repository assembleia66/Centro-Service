import React, { useState, useEffect } from 'react';
import {
  Phone, Clock, MapPin, ChevronDown, Flame, Recycle, Globe, Sun,
  Droplets, Play, Wrench, Shield, Award, CheckCircle,
  Facebook, Twitter, Youtube, ArrowUp, Mail, Menu, X, ChevronLeft, ChevronRight, Zap
} from 'lucide-react';
import { Button } from './components/Button';
import { FadeIn } from './components/FadeIn';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappNumber = "5521960154135";
  const whatsappMessage = encodeURIComponent("Olá, tenho interesse em serviço de refrigeração");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const handleWhatsappClick = () => {
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="font-sans text-gray-600 bg-white overflow-x-hidden w-full">

      {/* Fixed Header Wrapper */}
      <div className="sticky top-0 z-50 bg-white">
        {/* Top Header */}
        <div className="py-2 border-b border-gray-100 text-brand-blue font-semibold text-xs md:text-sm hidden md:block">
          <div className="container mx-auto px-16 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="text-brand-orange text-2xl"><Flame size={24} fill="currentColor" /></div>
              <div className="flex flex-col leading-none">
                <span className="text-xl md:text-2xl font-extrabold text-brand-blue tracking-tight">AIR SUPPLY</span>
                <span className="text-[10px] text-gray-400 tracking-[0.2em] font-normal uppercase">Climatização & Refrigeração</span>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2 group cursor-pointer hover:text-brand-orange transition-colors">
                <Phone size={14} className="text-gray-400 group-hover:text-brand-orange" />
                <span>(11) 99999-8888</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-gray-400" />
                <span>08:00 - 18:00</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-gray-400" />
                <span>São Paulo, SP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className={`bg-white transition-all duration-300 ${isScrolled ? 'shadow-lg py-2' : 'py-4'}`}>
          <div className="container mx-auto px-16 flex justify-between items-center">
            {/* Mobile Logo (visible only on mobile) */}
            <div className="md:hidden flex items-center space-x-2">
              <Flame className="text-brand-orange" size={24} fill="currentColor" />
              <span className="text-lg font-extrabold text-brand-blue">AIR SUPPLY</span>
            </div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex gap-8 items-center">
              {['Início', 'Recursos', 'Serviços', 'Sobre', 'Equipe', 'Blog', 'Contatos'].map((item, idx) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "")}`}
                    className={`text-sm font-semibold transition-colors flex items-center gap-1 hover:text-brand-lightBlue ${idx === 0 ? 'text-brand-lightBlue border border-brand-lightBlue px-4 py-1.5 rounded-full' : 'text-gray-700'}`}
                  >
                    {item}
                    {['Início', 'Recursos', 'Sobre', 'Blog'].includes(item) && <ChevronDown size={10} />}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Button variant="orange" onClick={handleWhatsappClick}>Agendar Visita</Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden text-brand-blue" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-16 flex flex-col gap-4">
              {['Início', 'Recursos', 'Serviços', 'Sobre', 'Equipe', 'Blog', 'Contatos'].map((item) => (
                <a key={item} href="#" className="text-gray-700 font-semibold py-2 border-b border-gray-50">{item}</a>
              ))}
              <Button variant="orange" className="w-full text-center" onClick={handleWhatsappClick}>Agendar Visita</Button>
            </div>
          )}
        </nav>
      </div>

      {/* Hero Section */}
      <header className="relative h-[600px] flex items-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/id/1066/1920/800"
            alt="Técnico de Ar Condicionado"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/90 to-transparent"></div>
        </div>
        <div className="container mx-auto px-16 relative z-10">
          <FadeIn direction="right">
            <div className="max-w-2xl text-white">
              <h2 className="text-2xl md:text-3xl font-light mb-2">Residencial e Comercial</h2>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                Soluções Completas em <br /><span className="text-brand-orange">Climatização</span>
              </h1>
              <p className="text-lg mb-8 opacity-90 leading-relaxed max-w-lg">
                Instalação, manutenção e reparo especializado em sistemas de ar condicionado e refrigeração. Mantenha seu ambiente confortável e eficiente o ano todo.
              </p>
              <Button variant="white">Nossos Serviços</Button>
            </div>
          </FadeIn>
        </div>
      </header >

      {/* Features Icons */}
      < section className="bg-slate-50 py-20" >
        <div className="container mx-auto px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Recycle, title: "Aquecimento e Resfriamento", desc: "Instalação e reparo completo para todas as grandes marcas de HVAC." },
              { icon: Globe, title: "Refrigeração Comercial", desc: "Manutenção especializada para câmaras frias, freezers e expositores." },
              { icon: Sun, title: "Planos Preventivos", desc: "Manutenção agendada para estender a vida útil e reduzir custos." },
              { icon: Droplets, title: "Eficiência Energética", desc: "Soluções ecológicas que reduzem sua conta de luz e pegada de carbono." }
            ].map((feature, idx) => (
              <FadeIn key={idx} delay={idx * 100} className="text-center group">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md text-brand-lightBlue group-hover:bg-brand-lightBlue group-hover:text-white transition-all duration-300">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-lg font-bold text-brand-blue mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{feature.desc}</p>
                <div className="text-brand-lightBlue text-xl tracking-widest group-hover:tracking-[0.5em] transition-all">...</div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section >

      {/* Repairs & Services Split */}
      < section className="py-20 overflow-hidden" >
        <div className="container mx-auto px-16 flex flex-col md:flex-row items-center gap-12">
          <FadeIn direction="left" className="flex-1 w-full relative">
            <div className="relative rounded-tl-[100px] rounded-br-[20px] overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/id/108/600/600" alt="Técnico trabalhando" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
          </FadeIn>

          <div className="flex-1 w-full">
            <FadeIn direction="right">
              <div className="text-brand-orange font-bold text-sm uppercase mb-2 tracking-wider">Manutenção Especializada</div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-6">Reparos e Serviços de Confiança</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Nossos técnicos certificados estão prontos para lidar com qualquer desafio, desde reparos emergenciais em AC residencial até instalações complexas de refrigeração comercial. Orgulhamo-nos da confiabilidade, transparência e excelência técnica.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <Button variant="orange" onClick={handleWhatsappClick}>Agendar Serviço</Button>
                <div className="flex items-center gap-3 text-brand-orange font-bold text-xl">
                  <div className="w-10 h-10 rounded-full border-2 border-brand-orange flex items-center justify-center">
                    <Phone size={18} fill="currentColor" />
                  </div>
                  (11) 99999-8888
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section >

      {/* CTA Blue Section */}
      < section className="py-20 relative bg-brand-blue" >
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="https://picsum.photos/id/1012/1920/600" className="w-full h-full object-cover" alt="Fundo" />
        </div>
        <div className="container mx-auto px-16 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Atualize Seu Sistema Hoje</h2>
            <p className="text-brand-lightBlue text-lg">Peça um orçamento gratuito para novas instalações de alta eficiência.</p>
          </FadeIn>
          <FadeIn delay={200} className="flex gap-4">
            <Button variant="white">Saiba Mais</Button>
            <Button variant="outline" onClick={handleWhatsappClick}>Fale Conosco</Button>
          </FadeIn>
        </div>
      </section >

      {/* Featured Services Carousel */}
      < section className="py-20 bg-white" >
        <div className="container mx-auto px-16 text-center">
          <FadeIn direction="up">
            <div className="text-brand-orange font-bold text-sm uppercase mb-2">Como Podemos Ajudar</div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-12">Serviços em Destaque</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { img: "https://picsum.photos/id/107/400/300", title: "Termostatos Inteligentes", desc: "Instalação de controle climático moderno para máxima eficiência." },
              { img: "https://picsum.photos/id/447/400/300", title: "Limpeza de Dutos", desc: "Melhore a qualidade do ar interno e o desempenho do fluxo de ar." },
              { img: "https://picsum.photos/id/450/400/300", title: "Reparo de Emergência", desc: "Resposta rápida 24/7 para falhas críticas de refrigeração." }
            ].map((service, idx) => (
              <FadeIn key={idx} delay={idx * 150} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group text-left">
                <div className="overflow-hidden h-48">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-blue mb-3 group-hover:text-brand-lightBlue transition-colors">{service.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">{service.desc}</p>
                  <div className="text-brand-lightBlue text-xl tracking-widest">...</div>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 hover:bg-brand-orange hover:text-white hover:border-transparent transition-all">
              <ChevronLeft size={20} />
            </button>
            <button className="w-10 h-10 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-md hover:bg-brand-darkOrange transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section >

      {/* Request Quote Section */}
      < section className="flex flex-col lg:flex-row bg-slate-50" >
        <div className="w-full lg:w-1/2 min-h-[500px] relative">
          <img src="https://picsum.photos/id/1027/800/1000" alt="Fundo Orçamento" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-blue/20"></div>
        </div>
        <div className="w-full lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center bg-slate-50">
          <FadeIn direction="up">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-2">Solicite um Orçamento</h2>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-10">Serviço Rápido e Profissional</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Nome" className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all" />
                <input type="text" placeholder="Sobrenome" className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Endereço" className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all" />
                <input type="email" placeholder="E-mail" className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all" />
              </div>
              <select className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all text-gray-500">
                <option>Tenho interesse em...</option>
                <option>Reparo de Ar Condicionado</option>
                <option>Manutenção de Refrigeração</option>
                <option>Nova Instalação</option>
              </select>
              <div className="text-center pt-4">
                <Button variant="blue" className="w-full md:w-auto min-w-[200px]">Enviar Solicitação</Button>
              </div>
            </form>
          </FadeIn>
        </div>
      </section >

      {/* Advantage Circular Section */}
      < section className="py-24 bg-white overflow-hidden" >
        <div className="container mx-auto px-16 text-center">
          <FadeIn>
            <div className="text-brand-orange font-bold text-sm uppercase mb-2">Por Que Nos Escolher</div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-16">A Vantagem Air Supply</h2>
          </FadeIn>

          <div className="flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto gap-12 lg:gap-8">
            {/* Left Column */}
            <div className="flex-1 space-y-12 text-center lg:text-right">
              <FadeIn direction="right" delay={100}>
                <div className="group">
                  <div className="inline-flex w-12 h-12 rounded-full border border-brand-orange items-center justify-center text-brand-orange mb-4 lg:float-right lg:ml-4 group-hover:bg-brand-orange group-hover:text-white transition-all">
                    <Zap size={20} />
                  </div>
                  <div className="clear-both">
                    <h4 className="font-bold text-lg text-brand-blue mb-1">Economia de Energia</h4>
                    <p className="text-sm text-gray-500">Classificação SEER alta para consumo mínimo.</p>
                  </div>
                </div>
              </FadeIn>
              <FadeIn direction="right" delay={200}>
                <div className="group">
                  <div className="inline-flex w-12 h-12 rounded-full border border-brand-orange items-center justify-center text-brand-orange mb-4 lg:float-right lg:ml-4 group-hover:bg-brand-orange group-hover:text-white transition-all">
                    <Shield size={20} />
                  </div>
                  <div className="clear-both">
                    <h4 className="font-bold text-lg text-brand-blue mb-1">Garantia Estendida</h4>
                    <p className="text-sm text-gray-500">Tranquilidade com garantias de até 10 anos.</p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Center Image */}
            <div className="flex-1 flex justify-center relative z-10">
              <FadeIn direction="up">
                <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full border-[15px] border-slate-50 overflow-hidden shadow-2xl relative">
                  <img src="https://picsum.photos/id/20/400/400" alt="Vantagem Central" className="w-full h-full object-cover" />
                </div>
              </FadeIn>
            </div>

            {/* Right Column */}
            <div className="flex-1 space-y-12 text-center lg:text-left">
              <FadeIn direction="left" delay={100}>
                <div className="group">
                  <div className="inline-flex w-12 h-12 rounded-full border border-brand-orange items-center justify-center text-brand-orange mb-4 lg:float-left lg:mr-4 group-hover:bg-brand-orange group-hover:text-white transition-all">
                    <Wrench size={20} />
                  </div>
                  <div className="clear-both">
                    <h4 className="font-bold text-lg text-brand-blue mb-1">Atendimento 24/7</h4>
                    <p className="text-sm text-gray-500">Sempre disponíveis para reparos de emergência.</p>
                  </div>
                </div>
              </FadeIn>
              <FadeIn direction="left" delay={200}>
                <div className="group">
                  <div className="inline-flex w-12 h-12 rounded-full border border-brand-orange items-center justify-center text-brand-orange mb-4 lg:float-left lg:mr-4 group-hover:bg-brand-orange group-hover:text-white transition-all">
                    <Award size={20} />
                  </div>
                  <div className="clear-both">
                    <h4 className="font-bold text-lg text-brand-blue mb-1">Profissionais Certificados</h4>
                    <p className="text-sm text-gray-500">Técnicos experientes e qualificados.</p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          <div className="mt-16">
            <Button variant="orange">Ver Todos os Serviços</Button>
          </div>
        </div>
      </section >

      {/* Reviews & Specials */}
      < section className="py-20 bg-slate-50" >
        <div className="container mx-auto px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Reviews */}
            <FadeIn direction="right">
              <h2 className="text-3xl font-bold text-brand-blue mb-8">Depoimentos de Clientes</h2>
              <div className="bg-white p-10 rounded-xl shadow-lg relative">
                <div className="text-brand-lightBlue mb-6"><span className="text-6xl leading-none">“</span></div>
                <p className="text-gray-600 italic mb-8 relative z-10">
                  A Air Supply substituiu toda a nossa unidade de refrigeração comercial no fim de semana, sem tempo de inatividade para o nosso negócio. A equipe foi profissional, limpa e incrivelmente eficiente. Altamente recomendado!
                </p>
                <div className="flex items-center gap-4">
                  <img src="https://picsum.photos/id/64/100/100" alt="Cliente" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h5 className="font-bold text-brand-blue">Mariana Souza</h5>
                    <span className="text-xs text-gray-400">Proprietária de Restaurante, SP</span>
                  </div>
                </div>
                {/* Decorative triangle */}
                <div className="absolute -bottom-3 left-16 w-6 h-6 bg-white transform rotate-45 shadow-sm"></div>
              </div>
            </FadeIn>

            {/* Specials Card */}
            <FadeIn direction="left">
              <h2 className="text-3xl font-bold text-brand-blue mb-8">Ofertas Especiais</h2>
              <div className="bg-brand-lightBlue rounded-xl shadow-lg p-10 text-center text-white relative overflow-hidden group">
                {/* Dotted border container */}
                <div className="border-2 border-dashed border-white/40 rounded-lg p-8 h-full flex flex-col items-center justify-center relative z-10">
                  <Droplets size={48} className="mb-4 animate-bounce" />
                  <div className="text-2xl font-light mb-1">ECONOMIZE ATÉ</div>
                  <div className="text-6xl font-extrabold mb-2">R$ 450</div>
                  <p className="text-xs opacity-80 mb-6">*Em novas instalações de sistemas de AC de alta eficiência.<br />Válido apenas para novos clientes.</p>
                  <Button variant="white" className="text-brand-lightBlue hover:bg-white hover:text-brand-blue">Aproveitar Oferta</Button>
                </div>
                {/* Bg effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section >

      {/* Latest News */}
      < section className="py-20 bg-white" >
        <div className="container mx-auto px-16 text-center">
          <FadeIn direction="up">
            <div className="text-brand-orange font-bold text-sm uppercase mb-2">Blog e Notícias</div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-12">Últimas Notícias</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {[
              { img: "https://picsum.photos/id/201/400/250", title: "5 Sinais de que seu AC Precisa de Reparo", date: "12 Out, 2023" },
              { img: "https://picsum.photos/id/180/400/250", title: "Dicas de Manutenção em Refrigeração Comercial", date: "28 Set, 2023" },
              { img: "https://picsum.photos/id/252/400/250", title: "Entendendo a Eficiência Energética", date: "15 Set, 2023" }
            ].map((news, idx) => (
              <FadeIn key={idx} delay={idx * 100} className="bg-white group cursor-pointer">
                <div className="rounded-lg overflow-hidden mb-5 relative">
                  <img src={news.img} alt={news.title} className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <h3 className="text-lg font-bold text-brand-blue mb-3 group-hover:text-brand-orange transition-colors">{news.title}</h3>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><Clock size={12} className="text-brand-orange" /> {news.date}</span>
                  <span className="flex items-center gap-1"><Flame size={12} className="text-brand-orange" /> HVAC</span>
                </div>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">Insights detalhados sobre como manter seus sistemas de forma eficiente e quando chamar um profissional...</p>
                <button className="text-xs font-bold text-white bg-brand-orange px-4 py-2 rounded-full hover:bg-brand-darkOrange transition-colors">Ler Mais</button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section >

      {/* Logos */}
      < div className="bg-gray-50 py-12" >
        <div className="container mx-auto px-16 flex flex-wrap justify-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Using generic placeholders for logos via Lucide just to represent variety */}
          <div className="flex items-center gap-2"><Award size={40} /><span className="text-2xl font-bold">Trane</span></div>
          <div className="flex items-center gap-2"><Shield size={40} /><span className="text-2xl font-bold">Carrier</span></div>
          <div className="flex items-center gap-2"><Zap size={40} /><span className="text-2xl font-bold">Lennox</span></div>
          <div className="flex items-center gap-2"><Flame size={40} /><span className="text-2xl font-bold">Rheem</span></div>
        </div>
      </div >

      {/* Footer */}
      < footer className="text-white" >
        {/* Newsletter Bar */}
        < div className="bg-brand-darkBlue py-8 border-b border-white/5" >
          <div className="container mx-auto px-16 flex flex-col md:flex-row justify-center items-center gap-6">
            <input type="text" placeholder="Assine nossa Newsletter" className="bg-[#061524] border border-[#1c3552] rounded-full px-6 py-2 text-sm w-full md:w-80 outline-none focus:border-brand-lightBlue transition-colors" />
            <Button variant="blue" className="py-2 px-6 text-xs">Inscrever-se</Button>
            <div className="flex gap-4 ml-0 md:ml-8">
              <a href="#" className="w-8 h-8 rounded-full bg-[#1c3552] flex items-center justify-center hover:bg-brand-lightBlue transition-colors"><Facebook size={14} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#1c3552] flex items-center justify-center hover:bg-brand-lightBlue transition-colors"><Twitter size={14} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center hover:bg-brand-darkOrange transition-colors"><Youtube size={14} /></a>
            </div>
          </div>
        </div >

        {/* Main Footer */}
        < div className="bg-brand-blue py-16" >
          <div className="container mx-auto px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Flame className="text-brand-orange" size={24} fill="currentColor" />
                <div className="flex flex-col leading-none">
                  <span className="text-xl font-extrabold text-white">AIR SUPPLY</span>
                  <span className="text-[9px] text-gray-400 tracking-widest uppercase">Climatização & Refrigeração</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Líder na indústria de soluções HVAC. Garantimos seu conforto com serviços de instalação e reparo de alto nível, adaptados às suas necessidades.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Award size={18} /></div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><CheckCircle size={18} /></div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Shield size={18} /></div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Serviços</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                {['Reparo de AC', 'Refrigeração', 'Elétrica', 'Aquecimento', 'Hidráulica'].map(item => (
                  <li key={item} className="hover:text-brand-lightBlue transition-colors cursor-pointer flex items-center gap-2">
                    <span className="text-brand-lightBlue">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Atendimento</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                {['Fale Conosco', 'Sobre Nós', 'Blog e Artigos', 'Política de Privacidade', 'Termos de Uso'].map(item => (
                  <li key={item} className="hover:text-brand-lightBlue transition-colors cursor-pointer flex items-center gap-2">
                    <span className="text-brand-lightBlue">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Ligue Agora!</h4>
              <h3 className="text-2xl font-bold mb-6">(11) 99999-8888</h3>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-center gap-3"><Mail size={16} className="text-brand-lightBlue" /> contato@airsupply.com.br</li>
                <li className="flex items-start gap-3"><MapPin size={16} className="text-brand-lightBlue mt-1" /> Av. Paulista, 1000<br />São Paulo, SP</li>
                <li className="flex items-center gap-3"><ArrowUp size={16} className="text-brand-lightBlue" /> Como Chegar</li>
              </ul>
            </div>
          </div>

          <div className="container mx-auto px-16 mt-16 pt-8 border-t border-white/10 text-center text-xs text-gray-500">
            © 2023 Air Supply Climatização e Refrigeração. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 z-50 hover:bg-green-600 hover:scale-110 group"
        aria-label="Contato via WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" className="fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-24 right-9 w-12 h-12 bg-brand-lightBlue text-white rounded-full flex items-center justify-center shadow-xl transition-all duration-300 z-40 hover:bg-sky-700 ${isScrolled ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
      >
        <ArrowUp size={24} />
      </button>

    </div>
  );
}