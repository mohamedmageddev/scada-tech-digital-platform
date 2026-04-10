
import React, { useEffect, useRef } from 'react';
import { ChevronRight, ArrowRight, Monitor, Smartphone, Shield, Server, GraduationCap, Briefcase, Brain, Video, Megaphone, Wifi, PlayCircle, Package, Users, Settings, Headphones, Cloud, Database, Calendar, Zap } from 'lucide-react';
import { Language, Product, CMSContent, BlogPost, Service } from '../types';
import { TRANSLATIONS } from '../constants';

declare global {
  interface Window {
    Swiper: any;
  }
}

interface LandingProps {
  lang: Language;
  onNavigate: (page: string) => void;
  products?: Product[];
  services?: Service[];
  blogPosts?: BlogPost[];
  cmsContent?: CMSContent[];
  onPostSelect?: (id: number) => void;
  onProductSelect?: (id: string) => void;
}

const Landing: React.FC<LandingProps> = ({ lang, onNavigate, products = [], services = [], blogPosts = [], cmsContent = [], onPostSelect, onProductSelect }) => {
  const t = TRANSLATIONS[lang];
  const isRTL = lang === 'ar';
  const swiperRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initSwiper = () => {
      if (window.Swiper && containerRef.current && !swiperRef.current) {
        swiperRef.current = new window.Swiper('.servicesSwiper', {
          loop: true,
          speed: 1200,
          effect: 'fade',
          fadeEffect: { crossFade: true },
          dir: isRTL ? 'rtl' : 'ltr',
          autoplay: { 
            delay: 5000, 
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          },
          observer: true,
          observeParents: true,
          parallax: true,
          pagination: {
            el: '.swiper-pagination',
            clickable: true,
            renderBullet: function (index: number, className: string) {
              return `<span class="${className} w-2 h-2 bg-white/40 hover:bg-white rounded-full transition-all duration-300 mx-1 shadow-lg"></span>`;
            },
          },
          navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          },
        });
      }
    };

    const checkSwiper = setInterval(() => {
      if (window.Swiper) {
        initSwiper();
        clearInterval(checkSwiper);
      }
    }, 100);

    return () => {
      clearInterval(checkSwiper);
      if (swiperRef.current && swiperRef.current.destroy) {
        swiperRef.current.destroy();
        swiperRef.current = null;
      }
    };
  }, [isRTL]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'web': return <Monitor className="h-6 w-6" />;
      case 'mobile': return <Smartphone className="h-6 w-6" />;
      case 'cloud': return <Cloud className="h-6 w-6" />;
      case 'network': return <Wifi className="h-6 w-6" />;
      case 'security': return <Shield className="h-6 w-6" />;
      case 'ai': return <Brain className="h-6 w-6" />;
      case 'consulting': return <Briefcase className="h-6 w-6" />;
      case 'data': return <Database className="h-6 w-6" />;
      case 'training': return <GraduationCap className="h-6 w-6" />;
      default: return <Server className="h-6 w-6" />;
    }
  };

  const slides = [
    {
      id: 1,
      tag: lang === 'en' ? 'Development' : 'التصميم والبرمجة',
      title: lang === 'en' ? 'Professional Design & Programming' : 'التصميم والبرمجة الاحترافية',
      desc: lang === 'en' ? 'Transforming complex requirements into seamless digital experiences with modern stacks.' : 'نحول المتطلبات المعقدة إلى تجارب رقمية سلسة باستخدام أحدث تقنيات البرمجة العالمية.',
      img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop'
    },
    {
      id: 2,
      tag: lang === 'en' ? 'Networks' : 'تركيب وصيانة الشبكات',
      title: lang === 'en' ? 'Network Installation & Maintenance' : 'تركيب وصيانة الشبكات المؤسسية',
      desc: lang === 'en' ? 'Reliable and high-speed enterprise networking from physical setup to cloud integration.' : 'تأسيس وصيانة شبكات مؤسسية فائقة السرعة تضمن استمرارية أعمالك بكفاءة عالية.',
      img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 3,
      tag: lang === 'en' ? 'Security' : 'حلول الأمن السيبراني',
      title: lang === 'en' ? 'Integrated Cybersecurity Solutions' : 'حلول الأمن السيبراني الشاملة',
      desc: lang === 'en' ? 'Protecting your digital world with multi-layered defense and real-time threat detection.' : 'تحصين أصولك الرقمية بآليات دفاع متعددة الطبقات واكتشاف التهديدات في الوقت الفعلي.',
      img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 4,
      tag: lang === 'en' ? 'Artificial Intelligence' : 'تقنيات الذكاء الاصطناعي',
      title: lang === 'en' ? 'Advanced AI Technologies' : 'تقنيات الذكاء الاصطناعي المتطورة',
      desc: lang === 'en' ? 'Empowering your enterprise with machine learning and automated smart solutions.' : 'تمكين مؤسستك من خلال تعلم الآلة والحلول الذكية المؤتمتة لزيادة الإنتاجية.',
      img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 5,
      tag: lang === 'en' ? 'Consultancy' : 'الاستشارات التقنية',
      title: lang === 'en' ? 'Specialized Technical Consultancy' : 'الاستشارات التقنية المتخصصة',
      desc: lang === 'en' ? 'Expert guidance to navigate the digital landscape and optimize technical operations.' : 'توجيهات الخبراء للتنقل في المشهد الرقمي وتحسين العمليات التقنية لمؤسستك.',
      img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 6,
      tag: lang === 'en' ? 'Academy' : 'التدريب الالكتروني',
      title: lang === 'en' ? 'Professional E-Learning Services' : 'خدمات التدريب الإلكتروني الاحترافية',
      desc: lang === 'en' ? 'Bridging the skill gap with modern digital education and interactive training platforms.' : 'سد فجوة المهارات من خلال التعليم الرقمي الحديث ومنصات التدريب التفاعلية.',
      img: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=2070&auto=format&fit=crop'
    }
  ];

  return (
    <div className="flex flex-col" ref={containerRef}>
      {/* Hero Slider */}
      <section className="services-slider relative bg-gray-950 h-[75vh] md:h-[80vh] overflow-hidden">
        <div className="swiper servicesSwiper h-full w-full">
          <div className="swiper-wrapper">
            {slides.map((slide) => (
              <div key={slide.id} className="swiper-slide relative h-full w-full overflow-hidden">
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center animate-ken-burns scale-105"
                  style={{ backgroundImage: `url('${slide.img}')` }}
                ></div>
                
                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/75 to-transparent ${isRTL ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} z-0`}></div>
                
                {/* Content */}
                <div className="absolute inset-0 flex items-center z-10">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className={`max-w-4xl ${isRTL ? 'text-right' : 'text-left'} space-y-3 md:space-y-4`}>
                      
                      {/* Badge (Tagline) */}
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/20 border border-blue-400/30 backdrop-blur-md text-blue-300 text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] animate-slide-up" style={{ animationDelay: '100ms' }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
                        {slide.tag}
                      </div>

                      {/* Title - Optimized for Single Line Visibility */}
                      <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight whitespace-nowrap overflow-hidden text-ellipsis animate-slide-up" style={{ animationDelay: '300ms' }}>
                        {slide.title}
                      </h2>

                      {/* Description */}
                      <p className="text-xs md:text-base text-blue-50/60 max-w-xl leading-relaxed font-bold animate-slide-up" style={{ animationDelay: '500ms' }}>
                        {slide.desc}
                      </p>

                      {/* CTAs */}
                      <div className="flex flex-wrap gap-3 pt-2 animate-slide-up" style={{ animationDelay: '700ms' }}>
                        <button 
                          onClick={() => onNavigate('services')} 
                          className="group px-6 md:px-7 py-3 md:py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest transition-all shadow-xl hover:-translate-y-1 flex items-center gap-2"
                        >
                          {lang === 'en' ? 'Our Solutions' : 'حلولنا التقنية'}
                          <ChevronRight className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                        </button>
                        <button 
                          onClick={() => onNavigate('contact')} 
                          className="px-6 md:px-7 py-3 md:py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest transition-all backdrop-blur-xl"
                        >
                          {lang === 'en' ? 'Contact Us' : 'تواصل معنا'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Controls */}
          <div className="swiper-pagination !bottom-6 z-20"></div>
          <div className="hidden lg:block swiper-button-prev !text-white/20 hover:!text-white transition-all !left-6 scale-50"></div>
          <div className="hidden lg:block swiper-button-next !text-white/20 hover:!text-white transition-all !right-6 scale-50"></div>
        </div>
      </section>

      {/* Services Preview Grid */}
      <section className="py-20 bg-white relative overflow-hidden border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 mb-4 block">{isRTL ? 'قدراتنا الأساسية' : 'Core Capabilities'}</span>
            <h2 className="text-3xl md:text-5xl font-black text-black mb-6 tracking-tighter leading-none">{t.sections.latestServices}</h2>
            <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.filter(s => s.status === 'active').slice(0, 8).map((service) => (
              <div key={service.id} className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-[0_5px_15px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-all duration-500 group cursor-pointer" onClick={() => onNavigate('services')}>
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm group-hover:rotate-6">
                  {getIcon(service.icon)}
                </div>
                <h3 className="text-xl font-black text-black mb-3 group-hover:text-blue-600 transition-colors">{isRTL ? service.title_ar : service.title_en}</h3>
                <p className="text-black/60 text-xs leading-relaxed mb-8 line-clamp-2 font-bold">{isRTL ? service.description_ar : service.description_en}</p>
                <div className="flex items-center text-blue-600 font-black text-[9px] uppercase tracking-[0.2em]">
                  {lang === 'en' ? 'Learn More' : 'اكتشف المزيد'}
                  <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180 mr-2' : 'ml-2'} group-hover:translate-x-2 transition-transform`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Systems Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-4 block">{isRTL ? 'محرك الإنتاجية' : 'Productivity Engine'}</span>
            <h2 className="text-3xl md:text-5xl font-black text-black mb-6 tracking-tighter leading-none">{t.sections.products}</h2>
            <div className="h-1.5 w-16 bg-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 6).map((product) => (
              <div key={product.id} className="bg-white border border-gray-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden flex flex-col group">
                <div className="h-64 overflow-hidden relative bg-gray-100">
                  <img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'} bg-blue-600/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-black text-white uppercase tracking-widest shadow-lg`}>
                    {lang === 'en' ? 'Enterprise Node' : 'نظام مؤسسي'}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-4 text-accent">
                    <Package className="h-4 w-4" />
                    <span className="text-[9px] font-black uppercase tracking-widest">{lang === 'en' ? 'Productive Edge' : 'حلول برمجية متطورة'}</span>
                  </div>
                  <h3 className="text-xl font-black text-black mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                    {isRTL ? product.title_ar : product.title_en}
                  </h3>
                  <p className="text-black/70 text-xs leading-relaxed mb-8 flex-1 line-clamp-3 font-bold">
                    {isRTL ? product.description_ar : product.description_en}
                  </p>
                  <div className="pt-6 border-t border-gray-50 mt-auto flex flex-col gap-4">
                    <div className="text-accent font-black text-xl">{t.store.requestQuote}</div>
                    <button onClick={() => onProductSelect && onProductSelect(product.id)} className="w-full px-5 py-3.5 bg-gray-950 hover:bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-lg active:scale-95">
                      {t.store.viewDetails}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Stats */}
      <section className="bg-gray-950 py-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { val: '250+', label_en: 'Success Stories', label_ar: 'قصة نجاح رقمية' },
              { val: '50+', label_en: 'Active Partners', label_ar: 'شريك مؤسسي' },
              { val: '10+', label_en: 'Years of Mastery', label_ar: 'سنوات من الإتقان' },
              { val: '99%', label_en: 'Resilience Score', label_ar: 'معدل المرونة' }
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter transition-all group-hover:scale-110 group-hover:text-blue-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.2)]">{stat.val}</div>
                <div className="text-[8px] text-blue-400 font-black uppercase tracking-[0.4em] opacity-80">{isRTL ? stat.label_ar : stat.label_en}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-blue-600 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <span className="text-[9px] font-black uppercase tracking-[0.4em] mb-6 block text-blue-100">{isRTL ? 'جاهز للتحول؟' : 'Ready for Transformation?'}</span>
          <h2 className="text-3xl md:text-6xl font-black mb-12 tracking-tighter leading-none drop-shadow-xl">{lang === 'en' ? "Let's Build" : 'فلنبتكر معاً'}</h2>
          <button onClick={() => onNavigate('contact')} className="px-12 py-5 bg-white text-blue-600 font-black text-lg rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-4 mx-auto hover:bg-blue-50">
            {lang === 'en' ? 'Start Project' : 'ابدأ مشروعك'}
            <PlayCircle className="w-7 h-7" />
          </button>
        </div>
      </section>

      {/* WHY SCADA TECH? */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 mb-4 block">{isRTL ? 'عوامل النجاح' : 'Success Factors'}</span>
              <h2 className="text-3xl md:text-5xl font-black text-black mb-6 tracking-tighter leading-none">{t.sections.whyScada}</h2>
              <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full"></div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1 group">
                 <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-200 group-hover:rotate-12 transition-transform">
                    <Users className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-black text-black mb-4">{t.whyScada.expertTitle}</h3>
                 <p className="text-black/70 font-bold leading-relaxed text-sm">{t.whyScada.expertDesc}</p>
              </div>

              <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1 group">
                 <div className="w-16 h-16 bg-accent text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-orange-200 group-hover:rotate-12 transition-transform">
                    <Zap className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-black text-black mb-4">{t.whyScada.customTitle}</h3>
                 <p className="text-black/70 font-bold leading-relaxed text-sm">{t.whyScada.customDesc}</p>
              </div>

              <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 transition-all hover:shadow-xl hover:-translate-y-1 group">
                 <div className="w-16 h-16 bg-green-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-green-200 group-hover:rotate-12 transition-transform">
                    <Headphones className="w-8 h-8" />
                 </div>
                 <h3 className="text-xl font-black text-black mb-4">{t.whyScada.supportTitle}</h3>
                 <p className="text-black/70 font-bold leading-relaxed text-sm">{t.whyScada.supportDesc}</p>
              </div>
           </div>
        </div>
      </section>

      <style>{`
        .swiper-pagination-bullet-active { background: #3b82f6 !important; width: 25px !important; border-radius: 10px !important; }
        .swiper-button-next::after, .swiper-button-prev::after { font-size: 14px !important; font-weight: 900 !important; }

        @keyframes ken-burns {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-ken-burns {
          animation: ken-burns 15s ease-out infinite alternate;
        }

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); filter: blur(5px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        .animate-slide-up {
          opacity: 0;
          animation: slide-up 0.8s cubic-bezier(0.2, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default Landing;
