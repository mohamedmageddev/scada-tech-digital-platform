import React from 'react';
import { Language, CMSContent } from '../types';
import { Target, Users, Zap, CheckCircle2, Cpu, Code, GraduationCap, LayoutGrid, Headset } from 'lucide-react';

interface AboutProps {
  lang: Language;
  cmsContent: CMSContent[];
}

const About: React.FC<AboutProps> = ({ lang, cmsContent }) => {
  const isRTL = lang === 'ar';
  
  // Helper to get CMS value
  const getCms = (key: string, fallback: string) => {
    const item = cmsContent.find(i => i.key === key);
    return item ? (lang === 'en' ? item.value_en : item.value_ar) : fallback;
  };

  // Get dynamic background image
  const headerBg = getCms('about_header_image', 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop');

  const content = {
    bio: isRTL 
      ? "شركة سكاد تيك للخدمات الرقمية هي شركة متخصّصة في تقديم حلول تقنية متكاملة للشركات والمؤسسات، من تصميم وبناء الأنظمة والمنصات الرقمية إلى خدمات الدعم والصيانة. تركز سكاد تيك على الابتكار والتخصيص لتلبية احتياجات الأعمال وتقديم قيمة حقيقية لعملائها عبر حلول ذكية وفعّالة."
      : "Scada Tech Digital Services is a specialized firm providing integrated technical solutions for companies and institutions, ranging from designing and building digital systems and platforms to support and maintenance services. Scada Tech focuses on innovation and customization to meet business needs and deliver real value to its clients through smart and effective solutions.",
    coreTitle: isRTL ? "مجالات العمل الأساسية:" : "Core Business Areas:",
    featuresTitle: isRTL ? "مميزاتنا:" : "Our Features:",
    businessAreas: isRTL ? [
      "تطوير المنصات الإلكترونية وأنظمة الإدارة.",
      "بناء تطبيقات الويب والموبايل.",
      "حلول التعليم الإلكتروني ونظم الإدارة التعليمية.",
      "أنظمة نقاط البيع، العيادات، المعاهد، المستشفيات وغيرها.",
      "استشارات تقنية ودعم فني مستمر."
    ] : [
      "Development of electronic platforms and management systems.",
      "Building web and mobile applications.",
      "E-learning solutions and educational management systems.",
      "POS, clinics, institutes, hospitals systems, and more.",
      "Technical consulting and continuous technical support."
    ],
    features: isRTL ? [
      "خبرة في تحليل احتياجات العملاء وتحويلها إلى حلول قابلة للتنفيذ.",
      "فريق محترف في التصميم والتطوير والاختبار.",
      "التزام بالمواعيد وجودة عالية في التنفيذ.",
      "حلول مرنة قابلة للتوسع حسب نمو العمل."
    ] : [
      "Expertise in analyzing customer needs and transforming them into actionable solutions.",
      "Professional team in design, development, and testing.",
      "Commitment to deadlines and high quality in execution.",
      "Flexible, scalable solutions according to business growth."
    ]
  };

  const areaIcons = [LayoutGrid, Code, GraduationCap, Cpu, Headset];

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="relative bg-gray-900 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={headerBg} 
            alt="Technology Background" 
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 to-gray-900"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter drop-shadow-2xl">
            {getCms('about_title', lang === 'en' ? 'About Scada Tech' : 'عن سكاد تيك')}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed">
            {getCms('about_desc', lang === 'en' 
              ? 'Your partner in digital transformation, security, and enterprise software solutions.' 
              : 'شريكك في التحول الرقمي والأمن والحلول البرمجية للمؤسسات.')}
          </p>
        </div>
      </div>

      {/* Mission & Vision & Team */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-12 bg-gray-50 rounded-[3rem] border border-gray-100 transition-all hover:shadow-2xl">
              <div className="w-20 h-20 bg-blue-100 text-primary rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                <Target className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-black mb-6 text-blue-600">{getCms('mission_title', lang === 'en' ? 'Our Mission' : 'مهمتنا')}</h3>
              <p className="text-gray-500 font-bold leading-relaxed">
                {getCms('mission_text', lang === 'en' 
                  ? 'To provide secure, scalable, and innovative digital services that empower businesses to thrive.' 
                  : 'تقديم خدمات رقمية آمنة وقابلة للتطوير ومبتكرة تمكن الشركات من الازدهار.')}
              </p>
            </div>
            
            <div className="text-center p-12 bg-gray-50 rounded-[3rem] border border-gray-100 transition-all hover:shadow-2xl">
              <div className="w-20 h-20 bg-orange-100 text-accent rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                <Zap className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-black mb-6 text-blue-600">{lang === 'en' ? 'Our Vision' : 'رؤيتنا'}</h3>
              <p className="text-gray-500 font-bold leading-relaxed">
                {lang === 'en' 
                  ? 'To be the leading digital infrastructure provider in the MENA region.' 
                  : 'أن نكون المزود الرائد للبنية التحتية الرقمية في منطقة الشرق الأوسط وشمال أفريقيا.'}
              </p>
            </div>

            <div className="text-center p-12 bg-gray-50 rounded-[3rem] border border-gray-100 transition-all hover:shadow-2xl">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                <Users className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-black mb-6 text-blue-600">{lang === 'en' ? 'Our Team' : 'فريقنا'}</h3>
              <p className="text-gray-500 font-bold leading-relaxed">
                {lang === 'en' 
                  ? 'A group of certified engineers and security experts dedicated to your success.' 
                  : 'مجموعة من المهندسين وخبراء الأمن المعتمدين المكرسين لنجاحك.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Company Overview Section */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Image Content */}
            <div className={`order-2 ${isRTL ? 'lg:order-1' : 'lg:order-2'} relative`}>
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl"></div>
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop" 
                  alt="Scada Tech Innovation" 
                  className="w-full h-[500px] object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
              </div>
            </div>

            {/* Text Content */}
            <div className={`order-1 ${isRTL ? 'lg:order-2 text-right' : 'lg:order-1 text-left'}`}>
              <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-100 text-primary text-[10px] font-black uppercase tracking-[0.3em]">
                {isRTL ? 'نبذة عن الشركة' : 'Company Overview'}
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 leading-tight tracking-tighter">
                {isRTL ? 'نبذة عن شركة سكاد تيك' : 'About Scada Tech Company'}
              </h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed font-bold">
                {content.bio}
              </p>

              {/* Business Areas */}
              <div className="mb-12">
                <h4 className="text-xl font-black text-blue-700 mb-6 flex items-center gap-2">
                  <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
                  {content.coreTitle}
                </h4>
                <div className="space-y-4">
                  {content.businessAreas.map((area, idx) => {
                    const Icon = areaIcons[idx] || CheckCircle2;
                    return (
                      <div key={idx} className="flex items-center gap-4 group">
                        <div className="w-10 h-10 bg-white shadow-sm border border-gray-100 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-gray-700 font-bold text-sm md:text-base">{area}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-xl font-black text-accent mb-6 flex items-center gap-2">
                  <span className="w-8 h-1 bg-accent rounded-full"></span>
                  {content.featuresTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-bold text-sm leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;