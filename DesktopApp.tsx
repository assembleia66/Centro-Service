
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXTwitter } from '@fortawesome/free-brands-svg-icons';
import {
    Phone, Clock, MapPin, ChevronDown, Fan, Recycle, Globe, Sun,
    Droplets, Play, Wrench, Shield, Award, CheckCircle,
    Facebook, Twitter, Youtube, ArrowUp, Mail, Menu, X, ChevronLeft, ChevronRight, Zap, Flame,
    Snowflake, Building2, ClipboardCheck, Leaf
} from 'lucide-react';
import { Button } from './components/desktop/Button';
import { FadeIn } from './components/desktop/FadeIn';
import { WhatsAppCarousel } from './components/desktop/WhatsAppCarousel';
import { Testimonials } from './components/desktop/Testimonials';

export default function DesktopApp() {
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
        <div id="inicio" className="font-sans text-gray-600 bg-white overflow-x-hidden w-full scroll-mt-32">

            {/* Fixed Header Wrapper */}
            <div className="fixed top-0 left-0 right-0 z-50 bg-white">
                {/* Top Header */}
                <div className="py-2 border-b border-gray-100 text-brand-blue font-semibold text-xs md:text-sm hidden md:block">
                    <div className="container mx-auto px-6 md:px-16 flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <div className="text-brand-orange text-2xl animate-spin-slow"><Fan size={24} /></div>
                            <div className="flex flex-col leading-none">
                                <span className="text-xl md:text-2xl font-extrabold text-brand-blue tracking-tight">CENTRO SERVICE</span>
                                <span className="text-[10px] text-gray-400 tracking-[0.2em] font-normal uppercase">Climatização & Refrigeração</span>
                            </div>
                        </div>
                        <div className="flex gap-6">
                            <div className="flex items-center gap-2 group cursor-pointer hover:text-brand-orange transition-colors">
                                <Phone size={14} className="text-gray-400 group-hover:text-brand-orange" />
                                <span>(21) 96015-4135</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={14} className="text-gray-400" />
                                <span>08:00 - 20:00</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={14} className="text-gray-400" />
                                <span>Rio de Janeiro, RJ</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className={`bg-white transition-all duration-300 ${isScrolled ? 'shadow-lg py-2' : 'py-4'}`}>
                    <div className="container mx-auto px-6 md:px-16 flex justify-between items-center">
                        {/* Mobile Logo (visible only on mobile) */}
                        <div className="md:hidden flex items-center space-x-2">
                            <Fan className="text-brand-orange animate-spin-slow" size={24} />
                            <span className="text-lg font-extrabold text-brand-blue">CENTRO SERVICE</span>
                        </div>

                        {/* Desktop Menu */}
                        <ul className="hidden md:flex gap-8 items-center">
                            {['Início', 'Recursos', 'Serviços', 'Clientes', 'Ofertas', 'Dicas', 'Contatos'].map((item, idx) => (
                                <li key={item}>
                                    <a
                                        href={item === 'Contatos' ? whatsappUrl : `#${item.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "")}`}
                                        target={item === 'Contatos' ? '_blank' : undefined}
                                        rel={item === 'Contatos' ? 'noopener noreferrer' : undefined}
                                        className={`text-sm font-semibold transition-colors flex items-center gap-1 hover:text-brand-lightBlue ${idx === 0 ? 'text-brand-lightBlue border border-brand-lightBlue px-4 py-1.5 rounded-full' : 'text-gray-700'}`}
                                    >
                                        {item}
                                        {['Início', 'Recursos', 'Clientes', 'Dicas'].includes(item) && <ChevronDown size={10} />}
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
                            {['Início', 'Recursos', 'Serviços', 'Clientes', 'Ofertas', 'Dicas', 'Contatos'].map((item) => (
                                <a
                                    key={item}
                                    href={item === 'Contatos' ? whatsappUrl : `#${item.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "")}`}
                                    target={item === 'Contatos' ? '_blank' : undefined}
                                    rel={item === 'Contatos' ? 'noopener noreferrer' : undefined}
                                    className="text-gray-700 font-semibold py-2 border-b border-gray-50"
                                >
                                    {item}
                                </a>
                            ))}
                            <Button variant="orange" className="w-full text-center" onClick={handleWhatsappClick}>Agendar Visita</Button>
                        </div>
                    )}
                </nav>
            </div>

            {/* Spacer for fixed header */}
            <div className="h-[100px] md:h-[120px]"></div>

            {/* Hero Section */}
            <header className="relative h-[600px] flex items-center bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/hero_opt.jpg"
                        alt="Técnico de Ar Condicionado"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/90 to-transparent"></div>
                </div>
                <div className="container mx-auto px-6 md:px-16 relative z-10">
                    <FadeIn direction="right">
                        <div className="max-w-2xl text-white">
                            <h2 className="text-xl md:text-3xl font-light mb-2">Residencial e Comercial</h2>
                            <h1 className="text-3xl md:text-6xl font-extrabold mb-6 leading-tight">
                                Soluções Completas em <span className="text-brand-orange">Climatização</span> e <span className="text-brand-orange">Refrigeração</span>
                            </h1>
                            <p className="text-base md:text-lg mb-8 opacity-90 leading-relaxed max-w-lg">
                                Manutenção, conserto e instalação especializada em sistemas de ar condicionado e geladeiras. Garanta conforto e eficiência para sua casa e negócio o ano todo.
                            </p>
                            <Button variant="white">Nossos Serviços</Button>
                        </div>
                    </FadeIn>
                </div>
            </header >

            {/* Features Icons */}
            < section id="recursos" className="bg-slate-50 py-20 scroll-mt-32" >
                <div className="container mx-auto px-6 md:px-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Snowflake, title: "Instalação e Reparo de AC", desc: "Soluções técnicas precisas para todas as marcas e modelos, garantindo máxima performance." },
                            { icon: Building2, title: "Soluções Comerciais", desc: "Expertise em sistemas de refrigeração para manter seu negócio funcionando sem interrupções." },
                            { icon: ClipboardCheck, title: "Planos de Cuidados", desc: "Aumente a vida útil do seu equipamento com nossa rotina de inspeção e limpeza programada." },
                            { icon: Leaf, title: "Eficiência e Sustentabilidade", desc: "Otimize seu consumo energético com diagnósticos inteligentes e soluções ecológicas." }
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
                <div className="container mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center gap-12">
                    <FadeIn direction="left" className="flex-1 w-full relative">
                        <div className="relative rounded-tl-[100px] rounded-br-[20px] overflow-hidden shadow-2xl">
                            <img src="/img1_opt.jpg" alt="Técnico trabalhando" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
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
                                    (21) 96015-4135
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section >

            {/* CTA Blue Section */}
            <section className="py-20 relative bg-brand-blue overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src="/frota.png?v=2" className="w-full h-full object-cover opacity-30" alt="Frota Centro Service" />
                </div>
                <div className="absolute inset-0 bg-brand-blue/70 z-[1]"></div>
                <div className="container mx-auto px-6 md:px-16 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Atualize Seu Sistema Hoje</h2>
                            <p className="text-brand-lightBlue text-lg">Peça um orçamento gratuito para novas instalações de alta eficiência.</p>
                        </div>
                        <div className="flex gap-4 flex-shrink-0">
                            <Button variant="white" onClick={() => window.location.href = '#dicas'}>Saiba Mais</Button>
                            <Button variant="outline" onClick={handleWhatsappClick}>Fale Conosco</Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Services Carousel */}
            < section id="servicos" className="py-20 bg-white scroll-mt-32" >
                <div className="container mx-auto px-6 md:px-16 text-center">
                    <FadeIn direction="up">
                        <div className="text-brand-orange font-bold text-sm uppercase mb-2">Como Podemos Ajudar</div>
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-12">Serviços em Destaque</h2>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {[
                            { img: "/img_a_opt.jpg", title: "Limpeza e higienização de ar condicionado", desc: "Serviço especializado de limpeza e higienização profunda. Elimine fungos, bactérias e o mau cheiro, aumentando a vida útil do seu aparelho." },
                            { img: "/img_b_opt.jpg", title: "Recarga de gás e eliminação de vazamentos", desc: "Seu Ar-Condicionado ou Geladeira parou de gelar? Recupere a potência máxima do seu equipamento com nossa recarga técnica e eliminação de vazamentos." },
                            { img: "/img_c_opt.jpg", title: "Reparo e Revisão Elétrica", desc: "Seu aparelho parou de ligar ou está desarmando o disjuntor? Não arrisque perder seu equipamento. Realizamos diagnóstico eletrônico avançado para reviver seu Ar-Condicionado ou Geladeira." }
                        ].map((service, idx) => (
                            <FadeIn key={idx} delay={idx * 150} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group text-left">
                                <div className="overflow-hidden h-64">
                                    <img src={service.img} alt={service.title} className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="p-4">
                                    <h3 className="text-xl font-bold text-brand-blue mb-2 group-hover:text-brand-lightBlue transition-colors">{service.title}</h3>
                                    <p className="text-sm text-gray-500 mb-3">{service.desc}</p>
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
                    <img src="/Contato_opt.jpg" alt="Fundo Orçamento" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-brand-blue/20"></div>
                </div>
                <div className="w-full lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center bg-slate-50">
                    <FadeIn direction="up">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-2">Solicite um Orçamento</h2>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-10">Serviço Rápido e Profissional</p>

                        {/* Form Logic */}
                        {(() => {
                            const [formStatus, setFormStatus] = useState<'idle' | 'submitting'>('idle');

                            const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
                                e.preventDefault();
                                setFormStatus('submitting');

                                const formData = new FormData(e.currentTarget);
                                const nome = formData.get('nome') as string;
                                const sobrenome = formData.get('sobrenome') as string;
                                const endereco = formData.get('endereco') as string;
                                const email = formData.get('email') as string;
                                const servico = formData.get('servico') as string;

                                const message = `🔧 *SOLICITAÇÃO DE ORÇAMENTO*

*Nome:* ${nome} ${sobrenome}
*E-mail:* ${email}
*Endereço:* ${endereco}
*Serviço:* ${servico}

Gostaria de solicitar um orçamento para o serviço acima. Aguardo retorno!`;

                                const encodedMessage = encodeURIComponent(message);
                                const whatsappUrl = `https://wa.me/5521960154135?text=${encodedMessage}`;

                                // Abrir WhatsApp
                                window.open(whatsappUrl, '_blank');

                                setFormStatus('idle');
                                (e.target as HTMLFormElement).reset();
                            };

                            return (
                                <div className="relative">
                                    <form className={`space-y-6 transition-opacity duration-300 ${formStatus === 'submitting' ? 'opacity-50 pointer-events-none' : ''}`} onSubmit={handleSubmit}>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <input name="nome" type="text" placeholder="Nome" required className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all" />
                                            <input name="sobrenome" type="text" placeholder="Sobrenome" required className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all" />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <input name="endereco" type="text" placeholder="Endereço" required className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all" />
                                            <input name="email" type="email" placeholder="E-mail" required className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all" />
                                        </div>
                                        <select name="servico" className="w-full px-6 py-4 rounded-full bg-white border-none shadow-sm focus:ring-2 focus:ring-brand-lightBlue outline-none transition-all text-gray-500">
                                            <option>Tenho interesse em...</option>
                                            <option>Reparo de Ar Condicionado</option>
                                            <option>Manutenção de Refrigeração</option>
                                            <option>Nova Instalação</option>
                                        </select>
                                        <div className="text-center pt-4">
                                            <Button variant="blue" className="w-full md:w-auto min-w-[200px]" disabled={formStatus === 'submitting'}>
                                                {formStatus === 'submitting' ? 'Abrindo WhatsApp...' : 'Enviar via WhatsApp'}
                                            </Button>
                                        </div>
                                    </form>
                                </div>
                            );
                        })()}
                    </FadeIn>
                </div>
            </section >

            {/* Advantage Circular Section */}
            < section className="py-24 bg-white overflow-hidden" >
                <div className="container mx-auto px-6 md:px-16 text-center">
                    <FadeIn>
                        <div className="text-brand-orange font-bold text-sm uppercase mb-2">Por Que Nos Escolher</div>
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-16">A Vantagem Centro Service</h2>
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
                                        <h4 className="font-bold text-lg text-brand-blue mb-1">Economia na Conta de Luz</h4>
                                        <p className="text-sm text-gray-500">Tecnologia Inverter e projetos inteligentes para você gastar menos energia todo mês.</p>
                                    </div>
                                </div>
                            </FadeIn>
                            <FadeIn direction="right" delay={200}>
                                <div className="group">
                                    <div className="inline-flex w-12 h-12 rounded-full border border-brand-orange items-center justify-center text-brand-orange mb-4 lg:float-right lg:ml-4 group-hover:bg-brand-orange group-hover:text-white transition-all">
                                        <Shield size={20} />
                                    </div>
                                    <div className="clear-both">
                                        <h4 className="font-bold text-lg text-brand-blue mb-1">Garantia e Segurança</h4>
                                        <p className="text-sm text-gray-500">Durma tranquilo. Oferecemos garantia completa em todas as instalações e peças.</p>
                                    </div>
                                </div>
                            </FadeIn>
                        </div>

                        {/* Center Image */}
                        <div className="flex-1 flex justify-center relative z-10">
                            <FadeIn direction="up">
                                <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full border-[15px] border-slate-50 overflow-hidden shadow-2xl relative">
                                    <img src="/img2_opt.jpg" alt="Vantagem Central" className="w-full h-full object-cover" />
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
                        <Button variant="orange" onClick={() => window.open('/nossos-servicos.html', '_blank')}>Ver Todos os Serviços</Button>
                    </div>
                </div>
            </section >

            {/* Reviews & Specials */}
            < section className="py-20 bg-slate-50" >
                <div className="container mx-auto px-6 md:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                        {/* Testimonials Carousel */}
                        <FadeIn id="clientes" direction="right" className="h-full scroll-mt-32">
                            <h2 className="text-3xl font-bold text-brand-blue mb-8">O Que Dizem Nossos Clientes</h2>
                            <Testimonials />
                        </FadeIn>

                        {/* Specials Card */}
                        <FadeIn id="ofertas" direction="left" className="scroll-mt-32">
                            <h2 className="text-3xl font-bold text-brand-blue mb-8">Ofertas Especiais</h2>
                            <div className="bg-brand-lightBlue rounded-xl shadow-lg p-6 text-center text-white relative overflow-hidden group h-full flex flex-col justify-center">
                                {/* Dotted border container */}
                                <div className="border-2 border-dashed border-white/40 rounded-lg p-6 w-full flex flex-col items-center justify-center relative z-10">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Droplets size={24} className="animate-bounce" />
                                        <span className="text-lg font-light tracking-wide">Não espere o verão!</span>
                                    </div>

                                    <div className="text-xl font-bold mb-2 leading-tight">Limpeza de Ar Condicionado Split</div>

                                    <div className="flex items-baseline gap-3 mb-3 bg-white/10 px-6 py-2 rounded-full">
                                        <span className="text-4xl font-extrabold">R$ 380</span>
                                        <span className="text-sm font-medium opacity-90">em 3x s/ juros</span>
                                    </div>

                                    <p className="text-sm opacity-80 mb-5 max-w-xs mx-auto leading-snug">
                                        Elimine fungos e bactérias. Deixe seu ar novo de novo com a Centro Service!
                                    </p>

                                    <Button variant="white" className="text-brand-lightBlue hover:bg-white hover:text-brand-blue py-2 px-8 text-sm font-bold shadow-lg transform hover:-translate-y-1 transition-all">
                                        QUERO APROVEITAR
                                    </Button>
                                </div>
                                {/* Bg effect */}
                                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-blue/20 rounded-full -ml-10 -mb-10 blur-xl"></div>
                            </div>
                        </FadeIn>

                    </div>
                </div>
            </section >

            {/* Latest News */}
            < section id="dicas" className="py-20 bg-white scroll-mt-32" >
                <div className="container mx-auto px-6 md:px-16 text-center">
                    <FadeIn direction="up">
                        <div className="text-brand-orange font-bold text-sm uppercase mb-2">DICAS</div>
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-24">Dicas Centro Service</h2>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                        {[
                            {
                                img: "/card1_opt.jpg",
                                title: "Geladeira Gela o Freezer mas não a Parte de Baixo: O Que Pode Ser?",
                                date: "28 Nov, 2025",
                                url: "/geladeira-gela-freezer-mas-nao-embaixo.html",
                                desc: "Descubra os 4 motivos principais que fazem sua geladeira Frost Free parar de gelar embaixo e aprenda o que você pode testar sozinho antes de chamar o técnico."
                            },
                            {
                                img: "/card2_opt.jpg",
                                title: "Ar Condicionado Pingando Água Dentro do Quarto: 4 Causas e Soluções",
                                date: "30 Nov, 2025",
                                url: "/ar-condicionado-pingando-agua.html",
                                desc: "O vazamento de água na unidade interna é um dos problemas mais comuns. Descubra se é sujeira, dreno entupido ou falta de gás e como resolver."
                            },
                            {
                                img: "/card3_opt.jpg",
                                title: "Ar Condicionado Só Ventila e Não Gela? Descubra as 5 Principais Causas",
                                date: "30 Nov, 2025",
                                url: "/ar-condicionado-so-ventila.html",
                                desc: "Seu ar condicionado liga mas não gela? Descubra se é configuração errada, capacitor queimado ou falta de gás neste guia completo."
                            }
                        ].map((news, idx) => (
                            <FadeIn
                                key={idx}
                                delay={idx * 100}
                                className="bg-white group cursor-pointer"
                                onClick={() => news.url && window.open(news.url, '_blank')}
                            >
                                <div className="rounded-lg overflow-hidden mb-5 relative">
                                    <img src={news.img} alt={news.title} className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                                </div>
                                <h3 className="text-lg font-bold text-brand-blue mb-3 group-hover:text-brand-orange transition-colors">{news.title}</h3>
                                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                                    <span className="flex items-center gap-1"><Clock size={12} className="text-brand-orange" /> {news.date}</span>
                                    <span className="flex items-center gap-1"><Flame size={12} className="text-brand-orange" /> HVAC</span>
                                </div>
                                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{news.desc}</p>
                                <button
                                    className="text-xs font-bold text-white bg-brand-orange px-4 py-2 rounded-full hover:bg-brand-darkOrange transition-colors"
                                >
                                    Ler Mais
                                </button>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section >

            {/* Logos */}
            <img src="/img4.JPG" alt="Marcas Parceiras" className="w-full h-auto object-cover" />

            {/* Footer */}
            < footer className="text-white" >
                {/* Social Media Bar */}
                < div className="bg-brand-darkBlue py-8 border-b border-white/5" >
                    <div className="container mx-auto px-6 md:px-16 flex justify-center items-center">
                        <div className="flex gap-6">
                            <a href="#" className="w-12 h-12 rounded-full bg-[#1c3552] flex items-center justify-center text-gray-400 hover:bg-[#1877F2] hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-lg group">
                                <Facebook size={20} className="group-hover:scale-110 transition-transform" />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-full bg-[#1c3552] flex items-center justify-center text-gray-400 hover:bg-black hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-lg group">
                                <FontAwesomeIcon icon={faXTwitter} className="text-xl group-hover:scale-110 transition-transform" />
                            </a>
                            <a href="#" className="w-12 h-12 rounded-full bg-[#1c3552] flex items-center justify-center text-gray-400 hover:bg-[#FF0000] hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-lg group">
                                <Youtube size={20} className="group-hover:scale-110 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div >

                {/* Main Footer */}
                < div className="bg-brand-blue py-16" >
                    <div className="container mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <div>
                            <div className="flex items-center space-x-2 mb-6">
                                <div className="text-brand-orange text-2xl animate-spin-slow"><Fan size={24} /></div>
                                <div className="flex flex-col leading-none">
                                    <span className="text-xl font-extrabold text-white">CENTRO SERVICE</span>
                                    <span className="text-[9px] text-gray-400 tracking-widest uppercase">Climatização & Refrigeração</span>
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                Muito mais que reparos: garantimos seu conforto e tranquilidade com soluções de ponta em climatização e refrigeração.
                            </p>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Award size={18} /></div>
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><CheckCircle size={18} /></div>
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"><Shield size={18} /></div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">SOLUÇÕES</h4>
                            <ul className="space-y-3 text-sm text-gray-400">
                                {['Climatização e Ar Condicionado', 'Conserto de Refrigeradores', 'Serviços Elétricos', 'Instalação e Limpeza', 'Manutenção Preventiva'].map(item => (
                                    <li key={item} className="hover:text-brand-lightBlue transition-colors cursor-pointer flex items-center gap-2">
                                        <span className="text-brand-lightBlue">•</span> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">INSTITUCIONAL</h4>
                            <ul className="space-y-3 text-sm text-gray-400">
                                {['Agendar Visita Técnica', 'Sobre a Empresa', 'Blog e Notícias', 'Trabalhe Conosco', 'Política de Privacidade'].map(item => (
                                    <li key={item} className="hover:text-brand-lightBlue transition-colors cursor-pointer flex items-center gap-2">
                                        <span className="text-brand-lightBlue">•</span> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Ligue Agora!</h4>
                            <h3 className="text-2xl font-bold mb-6">(21) 96015-4135</h3>
                            <ul className="space-y-4 text-sm text-gray-400">
                                <li className="flex items-center gap-3"><Mail size={16} className="text-brand-lightBlue" /> centroservice.agenda@gmail.com</li>
                                <li className="flex items-start gap-3"><MapPin size={16} className="text-brand-lightBlue mt-1" /> Rio de Janeiro, RJ</li>
                                <li className="flex items-center gap-3"><ArrowUp size={16} className="text-brand-lightBlue" /> Como Chegar</li>
                            </ul>
                        </div>
                    </div>

                    <div className="container mx-auto px-6 md:px-16 mt-16 pt-8 border-t border-white/10 text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p>© 2023 Centro Service Climatização e Refrigeração. Todos os direitos reservados.</p>
                        <p>Desenvolvido por <span className="text-brand-orange font-bold">AG2 Design e Marketing</span></p>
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
