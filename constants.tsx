
import { Service, Product, Lead, VisitorLog, MediaItem, Order, BlogPost, Course, CMSContent, Ticket } from './types';

export const MOCK_MEDIA: MediaItem[] = [
  { id: 'm1', name: 'hero-banner.jpg', type: 'image', url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085', size: '1.2MB', createdAt: '2023-10-01' },
  { id: 'm2', name: 'intro-video.mp4', type: 'video', url: 'https://www.youtube.com/watch?v=6uT608K-S0U', size: '45MB', createdAt: '2023-10-05' },
  { id: 'm3', name: 'analytics-report.pdf', type: 'document', url: '#', size: '2.4MB', createdAt: '2023-10-10' }
];

export const MOCK_ORDERS: Order[] = [
  { id: 'ORD-101', serviceName: 'Web Development', date: '2023-10-25', amount: 1500, status: 'completed', customerName: 'Future Soft' },
  { id: 'ORD-102', serviceName: 'Cyber Audit', date: '2023-10-26', amount: 800, status: 'pending', customerName: 'Global Bank' }
];

export const MOCK_TICKETS: Ticket[] = [
  { id: 'TIC-101', category: 'technical', status: 'open', priority: 'high', date: '2023-10-28', subject: 'System access issue' }
];

export const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'Ahmed Ali', email: 'ahmed@example.com', phone: '01012345678', company: 'Tech Solutions', interest: 'Web Development', status: 'new', date: '2023-10-30' },
  { id: '2', name: 'Sarah Hassan', email: 'sarah@example.com', phone: '01123456789', company: 'Global Trade', interest: 'Cybersecurity', status: 'contacted', date: '2023-10-29' }
];

export const MOCK_VISITOR_LOGS: VisitorLog[] = [
  { id: '1', ip: '192.168.1.1', location: 'Cairo, Egypt', device: 'Desktop', browser: 'Chrome', timestamp: '2023-10-31 10:00:00', threatLevel: 'low' },
  { id: '2', ip: '10.0.0.5', location: 'Alexandria, Egypt', device: 'Mobile', browser: 'Safari', timestamp: '2023-10-31 10:05:00', threatLevel: 'medium' }
];

export const SERVICES: Service[] = [
  { id: '1', title_en: 'Design & Programming', title_ar: 'التصميم والبرمجة', description_en: 'Crafting robust digital experiences with cutting-edge technologies.', description_ar: 'نبتكر تجارب رقمية قوية باستخدام أحدث التقنيات وواجهات المستخدم العصرية.', price: 500, icon: 'web', category: 'Dev', status: 'active' },
  { id: '2', title_en: 'Mobile Apps Development', title_ar: 'تطوير تطبيقات الجوال', description_en: 'High-performance mobile applications for iOS and Android platforms.', description_ar: 'تطوير تطبيقات جوال متقدمة بأداء عالٍ متوافقة مع أنظمة أندرويد و iOS.', price: 700, icon: 'mobile', category: 'Dev', status: 'active' },
  { id: '3', title_en: 'Cloud Hosting', title_ar: 'الاستضافة السحابية', description_en: 'Secure, scalable, and high-performance cloud infrastructure.', description_ar: 'حلول استضافة سحابية آمنة وقابلة للتوسع تضمن سرعة واستقرار خدماتك.', price: 200, icon: 'cloud', category: 'Infra', status: 'active' },
  { id: '4', title_en: 'Networks Installation', title_ar: 'تركيب وصيانة الشبكات', description_en: 'Enterprise networking solutions from design to maintenance.', description_ar: 'تأسيس وصيانة البنية التحتية للشبكات السلكية واللاسلكية للمؤسسات.', price: 800, icon: 'network', category: 'Infra', status: 'active' },
  { id: '5', title_en: 'Cybersecurity Solutions', title_ar: 'حلول الأمن السيبراني', description_en: 'Protecting your digital assets with advanced defense mechanisms.', description_ar: 'تحصين أصولك الرقمية بآليات دفاع متقدمة وتدقيق أمني شامل للشركات.', price: 1200, icon: 'security', category: 'Security', status: 'active' },
  { id: '6', title_en: 'AI Technologies', title_ar: 'تقنيات الذكاء الاصطناعي', description_en: 'Intelligent automation to drive your business productivity.', description_ar: 'الأتمتة الذكية والتحليلات التنبؤية المعتمدة على نماذج الذكاء الاصطناعي.', price: 1500, icon: 'ai', category: 'AI', status: 'active' },
  { id: '7', title_en: 'Technical Consulting', title_ar: 'الاستشارات التقنية', description_en: 'Expert guidance for your digital transformation journey.', description_ar: 'توجيهات الخبراء للتخطيط لرحلة التحول الرقمي لمؤسستك بكفاءة عالية.', price: 400, icon: 'consulting', category: 'Consulting', status: 'active' },
  { id: '8', title_en: 'Enterprise Data Analytics', title_ar: 'تحليل البيانات للمؤسسات', description_en: 'Extracting value from your data to drive strategic decisions.', description_ar: 'تحويل البيانات الخام إلى رؤى أعمال استراتيجية لدعم اتخاذ القرار.', price: 1000, icon: 'data', category: 'Data', status: 'active' },
  { id: '9', title_en: 'E-Learning & Training', title_ar: 'التدريب الالكتروني', description_en: 'Professional digital training solutions for modern learners.', description_ar: 'تقديم حلول تدريبية وتعليمية احترافية عبر المنصات الرقمية الحديثة.', price: 300, icon: 'training', category: 'Edu', status: 'active' }
];

export const MOCK_PRODUCTS: Product[] = [
  { 
    id: 'p1', 
    title_en: 'Building Educational Platforms', 
    title_ar: 'بناء المنصات التعليمية', 
    description_en: 'Comprehensive interactive web-based educational platform supporting live and asynchronous learning with full LMS integration.', 
    description_ar: `منصة تعليمية تفاعلية قائمة على الويب، تدعم التعليم الحضوري (Live) والتعليم غير المتزامن.
واجهة استخدام عصرية وسهلة متوافقة مع اللغة العربية (RTL) وقابلة لإضافة لغات أخرى.
نظام إدارة محتوى تعليمي (LMS) متكامل لإدارة الدورات، الدروس، الوحدات، والاختبارات.
حسابات متعددة الصلاحيات (مدير – مدرب – متدرب) مع لوحة تحكم لكل فئة.
رفع وعرض المحتوى التعليمي (فيديو – ملفات – اختبارات – واجبات).
نظام اختبارات وتقييم آلي مع تقارير أداء وشهادات إتمام.
دعم البث المباشر والتسجيلات (Zoom / Teams / WebRTC).
نظام اشتراكات ودفع إلكتروني (اختياري).
تقارير وإحصائيات ذكية لمتابعة الأداء ونشاط المستخدمين.
أمان عالي وحماية للبيانات مع نسخ احتياطي دوري.
متوافقة مع الهواتف الذكية وجميع المتصفحات الحديثة.
تحسين لمحركات البحث (SEO) ودعم أدوات التحليل.
قابلية التوسع والتطوير المستقبلي حسب احتياجات الجهة.`, 
    price: 0, 
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1600&auto=format&fit=crop', 
    showPrice: false 
  },
  { 
    id: 'p2', 
    title_en: 'Institutes & Academies System', 
    title_ar: 'نظام إدارة المعاهد والأكاديميات', 
    description_en: 'Comprehensive management for training centers, students affairs, and financial tracking with a unified smart platform.', 
    description_ar: `نظام إدارة المعاهد والأكاديميات

نظام إلكتروني متكامل لإدارة وتشغيل المعاهد والأكاديميات التعليمية، يهدف إلى تنظيم العملية التعليمية والإدارية والمالية من خلال منصة واحدة ذكية.

أهم المميزات:

• إدارة الطلاب، المدربين، والموظفين.
• إدارة البرامج التدريبية والدورات والجداول.
• نظام تسجيل وقبول إلكتروني.
• إدارة الحضور والانصراف والتقييمات.
• اختبارات إلكترونية وشهادات معتمدة.
• نظام مالي متكامل (رسوم – فواتير – مدفوعات).
• تقارير وإحصائيات شاملة.
• صلاحيات متعددة ولوحات تحكم مخصصة.
• دعم التعليم الحضوري والأونلاين.
• أمان عالي وحفظ البيانات.

مناسب لـ:
المعاهد – الأكاديميات – مراكز التدريب – الجهات التعليمية.`, 
    price: 0, 
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1600&auto=format&fit=crop', 
    showPrice: false 
  },
  { 
    id: 'p3', 
    title_en: 'School Management System', 
    title_ar: 'نظام إدارة المدارس', 
    description_en: 'Comprehensive integrated electronic system for school management to organize educational, administrative, and financial processes.', 
    description_ar: `نظام إلكتروني متكامل لإدارة المدارس يهدف إلى تنظيم العملية التعليمية والإدارية والمالية من خلال منصة واحدة ذكية.

أهم المميزات:

• إدارة الطلاب، المعلمين، والإداريين.
• إدارة الصفوف، الشعب، والجداول الدراسية.
• نظام حضور وغياب وتقارير سلوكية.
• إدارة الاختبارات والدرجات والتقارير الأكاديمية.
• التواصل مع أولياء الأمور (رسائل – إشعارات).
• نظام مالي (رسوم – أقساط – فواتير).
• ملفات طلاب رقمية وسجلات أكاديمية.
• صلاحيات متعددة ولوحات تحكم مخصصة.
• تقارير وإحصائيات شاملة.
• أمان وحماية للبيانات.
• متوافق مع الهواتف الذكية.

مناسب لـ:
المدارس الحكومية والخاصة والدولية.`, 
    price: 0, 
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop', 
    showPrice: false 
  },
  { 
    id: 'p4', 
    title_en: 'Point of Sale (POS) System', 
    title_ar: 'نظام نقاط البيع', 
    description_en: 'Comprehensive electronic system for managing sales operations in retail stores and restaurants, facilitating inventory and customer tracking.', 
    description_ar: `نظام إلكتروني متكامل لإدارة عمليات البيع في المتاجر والمطاعم، يسهّل إدارة المبيعات والمخزون والعملاء من خلال واجهة سهلة وسريعة.

أهم المميزات:

• تسجيل عمليات البيع وإصدار الفواتير.
• دعم الدفع النقدي والإلكتروني.
• إدارة المنتجات والأسعار والخصومات.
• إدارة المخزون والتنبيهات.
• تقارير مبيعات وأرباح فورية.
• إدارة العملاء والموردين.
• دعم تعدد الفروع والمستخدمين.
• صلاحيات متعددة وسجل العمليات.
• يعمل أونلاين وأوفلاين (اختياري).
• متوافق مع الطابعات وأجهزة الباركود.

مناسب لـ:
المتاجر – السوبر ماركت – المطاعم – الصيدليات – الكافيهات.`, 
    price: 0, 
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1600&auto=format&fit=crop', 
    showPrice: false 
  },
  { 
    id: 'p5', 
    title_en: 'Clinic Management System', 
    title_ar: 'نظام إدارة العيادات', 
    description_en: 'Comprehensive electronic system for managing and operating clinics and medical centers, aimed at improving work efficiency and organizing medical and administrative services through a single secure platform.', 
    description_ar: `نظام إلكتروني متكامل لإدارة وتشغيل العيادات والمراكز الطبية، يهدف إلى تحسين كفاءة العمل وتنظيم الخدمات الطبية والإدارية من خلال منصة واحدة آمنة.

أهم المميزات:

• إدارة بيانات المرضى والملفات الطبية.
• نظام حجز المواعيد وإدارتها.
• إدارة الأطباء والطاقم الطبي.
• السجلات الطبية الإلكترونية (EMR).
• إدارة الفواتير والمدفوعات.
• وصفات طبية وتقارير تشخيصية.
• تقارير وإحصائيات تشغيلية.
• صلاحيات متعددة وسجل نشاط.
• إشعارات للمرضى (مواعيد – تنبيهات).
• أمان وحماية البيانات الطبية.
• متوافق مع الهواتف الذكية.

مناسب لـ:
العيادات – المراكز الطبية – المجمعات الطبية.`, 
    price: 0, 
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop', 
    showPrice: false 
  },
  { 
    id: 'p6', 
    title_en: 'Hospital Management System', 
    title_ar: 'نظام إدارة المستشفيات', 
    description_en: 'Comprehensive integrated electronic system for managing medical, administrative, and financial operations within hospitals, aimed at improving healthcare quality and operational efficiency through a single secure platform.', 
    description_ar: `نظام إلكتروني متكامل لإدارة العمليات الطبية والإدارية والمالية داخل المستشفيات، يهدف إلى تحسين جودة الرعاية الصحية ورفع كفاءة التشغيل عبر منصة واحدة آمنة.

أهم المميزات:

• إدارة المرضى والملفات الطبية الإلكترونية (EMR/EHR).
• إدارة الأقسام الطبية والعيادات والطوارئ.
• نظام حجز وإدارة المواعيد والتنويم.
• إدارة الأطباء والتمريض والموارد البشرية.
• إدارة الصيدلية والمخازن الطبية.
• نظام الفوترة والتأمين الطبي.
• تقارير وإحصائيات طبية وتشغيلية.
• صلاحيات متعددة وسجل تدقيق.
• تكامل مع الأجهزة الطبية والأنظمة الخارجية.
• أمان وحماية البيانات وفق المعايير الصحية.
• متوافق مع الويب والهواتف الذكية.

مناسب لـ:
المستشفيات العامة والخاصة – المجمعات الطبية – المستشفيات التخصصية.`, 
    price: 0, 
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1600&auto=format&fit=crop', 
    showPrice: false 
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  { 
    id: 1, 
    title_en: 'Cyber Warfare Risks in 2025', 
    title_ar: 'مخاطر الحروب السيبرانية في 2025', 
    excerpt_en: 'Infrastructure under state-sponsored threats.', 
    excerpt_ar: 'البنية التحتية الحيوية تحت تهديد مستمر من هجمات ترعاها دول.', 
    content_en: `The landscape of cyber warfare has shifted dramatically. State-sponsored actors are no longer just seeking information but aiming for disruption of critical services like power grids and water supplies.
The digital battlefield is evolving rapidly. Organizations must prioritize robust security frameworks to survive. Infrastructure protection is no longer optional but a critical business necessity.
We see a rise in sophisticated phishing and ransomware targeting vital sectors. 
Scada Tech provides the shield your enterprise needs for the future. Our approach ensures data integrity even under complex attack scenarios.`,
    content_ar: `لقد تحول مشهد الحروب السيبرانية بشكل كبير. لم يعد المهاجمون الذين ترعاهم الدول يسعون فقط للحصول على المعلومات، بل يهدفون إلى تعطيل الخدمات الحيوية مثل شبكات الكهرباء وإمدادات المياه.
يتطور ميدان المعركة الرقمية بسرعة مذهلة في الوقت الراهن. يجب على المؤسسات إعطاء الأولوية لأطر أمنية قوية للبقاء في المنافسة. لم يعد حماية البنية التحتية خياراً بل ضرورة عمل حاسمة لا غنى عنها.
نشهد ارتفاعاً في هجمات التصيد والبرمجيات الخبيثة المعقدة التي تستهدف القطاعات الحيوية. 
توفر سكاد تيك الدرع الذي تحتاجه مؤسستك لمواجهة تحديات المستقبل الرقمي. نهجنا يضمن سلامة البيانات حتى في ظل سيناريوهات الهجوم المعقدة.`,
    date: 'Oct 30', 
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1600&auto=format&fit=crop' 
  },
  { 
    id: 2, 
    title_en: 'AI Technologies & Enterprise Productivity', 
    title_ar: 'تقنيات الذكاء الاصطناعي وإنتاجية المؤسسات', 
    excerpt_en: 'Revolutionizing workflows with intelligent automation.', 
    excerpt_ar: 'ثورة في سير العمل باستخدام الأتمتة الذكية والتحليلات التنبؤية.', 
    content_en: `Artificial Intelligence is no longer a futuristic concept; it's the core of modern business productivity.
It's about augmenting human talent with the speed of machine learning algorithms.
Artificial Intelligence is revolutionizing how we handle daily corporate tasks. From automated data entry to advanced predictive modeling, the possibilities are endless. 
Companies adopting AI early gain a significant competitive edge in global markets. 
Let Scada Tech guide your integration of smart AI solutions today to optimize your workflow efficiency.`,
    content_ar: `لم يعد الذكاء الاصطناعي مفهوماً مستقبلياً، بل هو جوهر إنتاجية الأعمال الحديثة.
يتعلق الأمر بتعزيز الموهبة البشرية بسرعة خوارزميات تعلم الآلة المتقدمة.
يحدث الذكاء الاصطناعي ثورة في كيفية تعاملنا مع المهام اليومية للشركات الكبرى. من إدخال البيانات تلقائياً إلى النمذجة التنبؤية المتقدمة، فإن الاحتمالات لا حصر لها. 
تكتسب الشركات التي تتبنى الذكاء الاصطناعي مبكراً ميزة تنافسية كبيرة في الأسواق العالمية. 
دع سكاد تيك توجهك لدمج حلول الذكاء الاصطناعي الذكية اليوم لتحسين كفاءة سير العمل لديك بشكل كامل.`,
    date: 'Oct 28', 
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1600&auto=format&fit=crop' 
  },
  { 
    id: 3, 
    title_en: 'The Dawn of Quantum Computing', 
    title_ar: 'فجر الحوسبة الكمومية', 
    excerpt_en: 'Understanding the next giant leap in processing power.', 
    excerpt_ar: 'فهم القفزة الكبرى التالية في قدرات المعالجة الحاسوبية.', 
    content_en: `Quantum computing promises to solve problems that are currently impossible for classical computers.
Quantum computing is set to break the barriers of traditional processing limits. This technology utilizes qubits to perform complex calculations in seconds instead of years. 
Industries like cryptography and pharmaceuticals will see a massive paradigm shift soon. 
Preparing your data structure for the quantum era is a strategic long-term goal for large enterprises. 
Explore the potential of tomorrow with our research-backed insights and technical tools.`,
    content_ar: `تعد الحوسبة الكمومية بحل المشكلات التي يستحيل حالياً حلها بواسطة أجهزة الكمبيوتر الكلاسيكية.
ستؤدي الحوسبة الكمومية إلى كسر حواجز حدود المعالجة التقليدية الحالية تماماً. تستخدم هذه التقنية "الكيوبتات" لإجراء عمليات حسابية معقدة في ثوانٍ بدلاً من سنوات. 
ستشهد صناعات مثل التشفير والأدوية تحولاً هائلاً في النموذج المعتاد قريباً جداً. 
إن إعداد بنية البيانات الخاصة بك للعصر الكمومي هو هدف استراتيجي طويل الأمد للمؤسسات الكبرى. 
اكتشف إمكانات الغد من خلال رؤيتنا وأدواتنا التقنية المدعومة بالأبحاث المكثفة.`,
    date: 'Oct 25', 
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1600&auto=format&fit=crop' 
  },
  { 
    id: 4, 
    title_en: 'Data Analytics as a Strategic Asset', 
    title_ar: 'تحليل البيانات كأصل استراتيجي', 
    excerpt_en: 'Turning raw data into fuel for growth.', 
    excerpt_ar: 'تحويل البيانات الخام إلى وقود للنمو والتميز التنافسي.', 
    content_en: `Big data is only useful if it's actionable. Data is the new oil, but only if you have the right refinery. 
Advanced analytics help you understand customer behavior and optimize internal operations significantly. 
Real-time dashboards provide visual clarity for complex datasets in enterprise environments. 
Predictive analytics can forecast market trends before they become mainstream news for competitors. 
Scada Tech builds custom analytics engines that turn raw numbers into measurable revenue and growth.`,
    content_ar: `البيانات الضخمة مفيدة فقط إذا كانت قابلة للتنفيذ. البيانات هي النفط الجديد، ولكن فقط إذا كان لديك المصفاة التقنية الصحيحة لاستغلالها. 
يساعدك التحليل المتقدم في فهم سلوك العملاء وتحسين العمليات الداخلية للمؤسسة بشكل كبير. 
توفر لوحات التحكم في الوقت الفعلي وضوحاً مرئياً لمجموعات البيانات المعقدة في بيئات العمل. 
يمكن للتحليلات التنبؤية التنبؤ باتجاهات السوق قبل أن تصبح أخباراً سائدة للمنافسين. 
تبني سكاد تيك محركات تحليل مخصصة تحول الأرقام الخام إلى أرباح حقيقية ونمو ملموس.`,
    date: 'Oct 22', 
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop' 
  },
  { 
    id: 5, 
    title_en: 'Digital Transformation Strategies', 
    title_ar: 'استراتيجيات التحول الرقمي', 
    excerpt_en: 'Beyond upgrading hardware: A cultural shift.', 
    excerpt_ar: 'ما وراء تحديث الأجهزة: التحول كثقافة مؤسسية متكاملة.', 
    content_en: `Digital transformation is often misunderstood as just buying new software.
Digital transformation is a holistic journey that touches every part of an organization. It starts with a shift in culture and ends with integrated technology ecosystems. 
Companies must adapt or risk becoming obsolete in an increasingly digital world economy. 
Migrating to the cloud and automating workflows are the first steps of this evolution. 
Scada Tech is your dedicated partner for a smooth and successful transition to high-end digital operations.`,
    content_ar: `غالباً ما يتم فهم التحول الرقمي بشكل خاطئ على أنه مجرد شراء برمجيات جديدة.
التحول الرقمي هو رحلة شاملة تمس كل جزء من أجزاء المؤسسة العصرية اليوم. يبدأ الأمر بتغيير في الثقافة وينتهي بأنظمة تكنولوجية متكاملة ومنسجمة تماماً. 
يجب على الشركات التكيف أو المخاطرة بأن تصبح قديمة في اقتصاد عالمي رقمي متزايد. 
يعد الانتقال إلى السحابة وأتمتة سير العمل الخطوات الأولى في هذا التطور الكبير. 
سكاد تيك هي شريكك المخصص لضمان انتقال سلس وناجح إلى العمليات الرقمية المتطورة.`,
    date: 'Oct 20', 
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop' 
  },
  { 
    id: 6, 
    title_en: 'Governance & Institutional Excellence', 
    title_ar: 'الحوكمة والتميز المؤسسي', 
    excerpt_en: 'The framework for sustainable institutional growth.', 
    excerpt_ar: 'إطار العمل التنظيمي للنمو المؤسسي المستدام والشفافية.', 
    content_en: `Strong governance is the backbone of any successful enterprise. Institutional excellence is built on the foundation of transparency and accountability. 
Proper governance frameworks ensure that digital systems align with strategic business goals perfectly. 
It minimizes risks related to compliance and data privacy in complex legal environments. 
Efficient management structures lead to sustainable growth and investor confidence in the long run. 
Scada Tech provides the technical systems that support high-standard institutional governance and operational transparency.`,
    content_ar: `الحوكمة القوية هي العمود الفقري لأي مؤسسة نجحة. يبنى التميز المؤسسي على أساس الشفافية والمساءلة والوضوح في جميع العمليات. 
تضمن أطر الحوكمة السليمة توافق الأنظمة الرقمية مع أهداف العمل الاستراتيجية الكبرى بشكل مثالي. 
كما أنها تقلل من المخاطر المتعلقة بالامتثال وخصوصية البيانات في البيئات القانونية المعقدة. 
تؤدي هياكل الإدارة الفعالة إلى نمو مستدام وثقة كبيرة لدى المستثمرين على المدى الطويل. 
توفر سكاد تيك الأنظمة التقنية التي تدعم الحوكمة المؤسسية رفيعة المستوى والشفافية التشغيلية.`,
    date: 'Oct 15', 
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop' 
  }
];

export const INITIAL_COURSES: Course[] = [
  { id: 1, title_en: 'Programming Fundamentals', title_ar: 'اساسيات البرمجة', description_en: 'Start your coding journey with core concepts and logical thinking.', description_ar: 'ابدأ رحلتك في عالم البرمجة عبر فهم المفاهيم الأساسية والتفكير المنطقي.', level_en: 'Beginner', level_ar: 'مبتدئ', duration: '30h', students: 2100, rating: 4.9, image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop' },
  { id: 2, title_en: 'Web Development Mastery', title_ar: 'تطوير المواقع الالكترونية', description_en: 'Build modern responsive websites using HTML, CSS, JS and React.', description_ar: 'بناء مواقع ويب حديثة ومتجاوبة باستخدام أحدث تقنيات الويب والريأكت.', level_en: 'Advanced', level_ar: 'متقدم', duration: '45h', students: 1250, rating: 4.9, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop' },
  { id: 3, title_en: 'Enterprise Network Security', title_ar: 'امن الشبكات', description_en: 'Secure enterprise networks from intrusions and unauthorized access.', description_ar: 'تأمين الشبكات المؤسسية وحمايتها من الاختراقات والوصول غير المصرح به.', level_en: 'Professional', level_ar: 'محترف', duration: '40h', students: 530, rating: 4.8, image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1600&auto=format&fit=crop' },
  { id: 4, title_en: 'Certified Cybersecurity Specialist', title_ar: 'الأمن السيبراني', description_en: 'Comprehensive defense strategies against global cyber threats.', description_ar: 'استراتيجيات دفاعية شاملة ضد التهديدات السيبرانية العالمية المتطورة.', level_en: 'Expert', level_ar: 'خبير', duration: '60h', students: 840, rating: 4.8, image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1600&auto=format&fit=crop' },
  { id: 5, title_en: 'Ethical Hacking (White Hat)', title_ar: 'الهاكر الاخلاقي', description_en: 'Learn to find and fix vulnerabilities like a pro white-hat hacker.', description_ar: 'تعلم اكتشاف الثغرات ومعالجتها باحترافية تامة في مجال الاختراق الأخلاقي.', level_en: 'Advanced', level_ar: 'متقدم', duration: '55h', students: 410, rating: 4.9, image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1600&auto=format&fit=crop' },
  { id: 6, title_en: 'AI & Machine Learning Engineering', title_ar: 'تقنيات الذكاء الاصطناعي', description_en: 'Master neural networks and intelligent automation systems.', description_ar: 'إتقان الشبكات العصبية وأنظمة الأتمتة الذكية والتعلم العميق.', level_en: 'Advanced', level_ar: 'متقدم', duration: '50h', students: 620, rating: 4.9, image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1600&auto=format&fit=crop' },
  { id: 7, title_en: 'Advanced Data Science', title_ar: 'علوم البيانات', description_en: 'Extract meaningful insights from big data using statistical modeling.', description_ar: 'استخراج رؤى هادفة من البيانات الضخمة باستخدام النمذجة الإحصائية.', level_en: 'Expert', level_ar: 'خبير', duration: '65h', students: 380, rating: 4.7, image: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?q=80&w=1600&auto=format&fit=crop' },
  { id: 8, title_en: 'Professional Data Analytics', title_ar: 'تحليل البيانات', description_en: 'Professional analysis and visualization for data-driven decisions.', description_ar: 'التحليل الاحترافي وتمثيل البيانات لدعم اتخاذ القرارات القائمة على الأرقام.', level_en: 'Intermediate', level_ar: 'متوسط', duration: '35h', students: 950, rating: 4.7, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop' }
];

export const INITIAL_CMS_DATA: CMSContent[] = [
  { id: 'c1', section: 'Home', key: 'hero_title', type: 'text', value_en: 'Digital Future', value_ar: 'مستقبل رقمي', lastUpdated: '2023-10-20' },
  { id: 'c2', section: 'Home', key: 'brand_name', type: 'text', value_en: 'Scada Tech', value_ar: 'سكاد تيك', lastUpdated: '2023-10-20' },
  { id: 'logo_1', section: 'Brand', key: 'brand_logo', type: 'image', value_en: '', value_ar: '', lastUpdated: '2024' },
  { id: 'logo_2', section: 'Brand', key: 'footer_logo', type: 'image', value_en: '', value_ar: '', lastUpdated: '2024' },
  
  // --- About Page ---
  { id: 'a1', section: 'About', key: 'about_title', type: 'text', value_en: 'About Scada Tech', value_ar: 'عن سكاد تيك', lastUpdated: '2024' },
  { id: 'a2', section: 'About', key: 'about_desc', type: 'textarea', value_en: 'Your partner in digital transformation.', value_ar: 'شريكك في التحول الرقمي والتميز المؤسسي.', lastUpdated: '2024' },
  { id: 'a3', section: 'About', key: 'mission_text', type: 'textarea', value_en: 'Empowering businesses with innovation.', value_ar: 'تمكين الأعمال من خلال الابتكار والتقنيات المتقدمة.', lastUpdated: '2024' },
  
  // --- Contact Page ---
  { id: 'ct1', section: 'Contact', key: 'contact_address', type: 'text', value_en: 'Egypt, Minia', value_ar: 'مصر، المنيا', lastUpdated: '2024' },
  { id: 'ct2', section: 'Contact', key: 'contact_phone1', type: 'text', value_en: '+201129338784', value_ar: '+201129338784', lastUpdated: '2024' },
  
  // --- Social Media ---
  { id: 'sm1', section: 'Social', key: 'social_facebook', type: 'text', value_en: 'https://facebook.com', value_ar: 'https://facebook.com', lastUpdated: '2024' },
  { id: 'sm2', section: 'Social', key: 'social_linkedin', type: 'text', value_en: 'https://linkedin.com', value_ar: 'https://linkedin.com', lastUpdated: '2024' },
  { id: 'sm3', section: 'Social', key: 'social_twitter', type: 'text', value_en: 'https://twitter.com', value_ar: 'https://twitter.com', lastUpdated: '2024' },

  // --- Newsletter ---
  { id: 'nl1', section: 'Newsletter', key: 'newsletter_title', type: 'text', value_en: 'Newsletter', value_ar: 'القائمة البريدية', lastUpdated: '2024' },
  { id: 'nl2', section: 'Newsletter', key: 'newsletter_desc', type: 'text', value_en: 'Subscribe for updates.', value_ar: 'اشترك للحصول على آخر التحديثات.', lastUpdated: '2024' },

  // --- Legal ---
  { id: 'lg1', section: 'Legal', key: 'privacy_policy', type: 'textarea', value_en: 'Privacy Policy content here...', value_ar: 'محتوى سياسة الخصوصية هنا...', lastUpdated: '2024' },

  // --- Careers ---
  { id: 'cr1', section: 'Careers', key: 'careers_text', type: 'textarea', value_en: 'Join our team today!', value_ar: 'انضم إلى فريقنا اليوم!', lastUpdated: '2024' },

  // --- Stats ---
  { id: 's1', section: 'Stats', key: 'stat_1_val', type: 'text', value_en: '250+', value_ar: '+٢٥٠', lastUpdated: '2023' },
  { id: 's2', section: 'Stats', key: 'stat_1_label', type: 'text', value_en: 'Projects', value_ar: 'مشروع', lastUpdated: '2023' },
  
  // --- SEO ---
  { id: 'seo_1', section: 'SEO', key: 'ga_tracking_id', type: 'text', value_en: 'G-XXXXXXXXXX', value_ar: 'G-XXXXXXXXXX', lastUpdated: '2024' },
  { id: 'seo_2', section: 'SEO', key: 'g_search_console_tag', type: 'text', value_en: '', value_ar: '', lastUpdated: '2024' },
  { id: 'seo_3', section: 'SEO', key: 'site_keywords', type: 'text', value_en: 'cybersecurity, enterprise systems, scada tech', value_ar: 'الأمن السيبراني، الأنظمة المؤسسية، سكاد تيك', lastUpdated: '2024' },
  { id: 'seo_4', section: 'SEO', key: 'site_description', type: 'text', value_en: 'Leading digital transformation agency.', value_ar: 'الوكالة الرائدة في التحول الرقمي والأمن السيبراني.', lastUpdated: '2024' }
];

export const TRANSLATIONS: any = {
  en: {
    nav: { home: 'Home', about: 'About', services: 'Services', products: 'Our Systems', blog: 'Blog', education: 'Academy', contact: 'Contact', login: 'Login', portal: 'Client Portal', logout: 'Logout' },
    dashboard: { 
      overview: 'Overview', products: 'Systems Store', services: 'Solutions', blog: 'Blog/Insights', education: 'Academy', leads: 'CRM Leads', media: 'Media Vault', settings: 'Settings', security: 'System Security', tickets: 'Support Tickets', orders: 'Orders', activeServices: 'Active Services', newTicket: 'New Ticket', totalSpend: 'Total Spend', cms: 'Generic CMS', page_cms: 'Page Management', identity: 'Brand Identity', seo: 'SEO & Analytics',
      logout: 'Sign Out',
      controlNode: 'Interactive Control Node',
      totalRevenue: 'Total Revenue',
      totalOrders: 'Total Orders',
      activeLeads: 'Active Leads',
      mediaAssets: 'Media Assets',
      revenueStream: 'Revenue Stream',
      resourceDist: 'Resource Distribution',
      cmsTitle: 'Dynamic Content Control',
      cmsDesc: 'Instantly update static text across the platform',
      translateContent: 'Translate Content',
      valueEn: 'English Translation',
      valueAr: 'Arabic Translation',
      lastUpdated: 'Last Updated',
      configureNode: 'Configure Node',
      activeNodeDesc: 'This control node is active. Management interface is rendered based on resource availability.',
      gaLabel: 'Google Analytics GA4 ID',
      gscLabel: 'Google Search Console Verification Tag',
      keywordsLabel: 'Meta Keywords (Global)',
      descLabel: 'Meta Description (Global)'
    },
    status: { pending: 'Pending', completed: 'Completed', cancelled: 'Cancelled', open: 'Open', in_progress: 'In Progress', closed: 'Closed' },
    store: { viewDetails: 'System Details', customPrice: 'Quote Needed', requestQuote: 'Request Quote' },
    blog: { readMore: 'Read Full Content', backToBlog: 'Back to Blog', videoHeader: 'Related Insights' },
    sections: { latestServices: 'Technical Solutions', latestNews: 'Insights Hub', stats: 'Global Impact', products: 'Advanced Systems', whyScada: 'Why Scada Tech?' },
    whyScada: {
        expertTitle: 'Expert Team',
        expertDesc: 'Specialized engineers in design, programming, networks, and cybersecurity.',
        customTitle: 'Custom Solutions',
        customDesc: 'We build exactly what your business needs to grow.',
        supportTitle: '24/7 Technical Support',
        supportDesc: 'We are always here to ensure your systems run smoothly and efficiently.'
    }
  },
  ar: {
    nav: { home: 'الرئيسية', about: 'من نحن', services: 'خدماتنا', products: 'الأنظمة', blog: 'المدونة', education: 'الأكاديمية', contact: 'اتصل بنا', login: 'دخول', portal: 'بوابة العملاء', logout: 'خروج' },
    dashboard: { 
      overview: 'نظرة عامة', products: 'متجر الأنظمة', services: 'الحلول التقنية', blog: 'المدونة والرؤى', education: 'الأكاديمية', leads: 'إدارة العملاء', media: 'مكتبة الوسائط', settings: 'الإعدادات', security: 'أمن النظام', tickets: 'تذاكر الدعم', orders: 'الطلبات', activeServices: 'الخدمات النشطة', newTicket: 'تذكرة جديدة', totalSpend: 'إجمالي المصروفات', cms: 'الإدارة العامة', page_cms: 'إدارة الصفحات', identity: 'الهوية البصرية', seo: 'السيو والتحليلات',
      logout: 'تسجيل الخروج',
      controlNode: 'وحدة التحكم التفاعلية',
      totalRevenue: 'إجمالي الإيرادات',
      totalOrders: 'إجمالي الطلبات',
      activeLeads: 'العملاء المحتملين',
      mediaAssets: 'الوسائط المتاحة',
      revenueStream: 'مخطط الإيرادات',
      resourceDist: 'توزيع الموارد',
      cmsTitle: 'التحكم في المحتوى الديناميكي',
      cmsDesc: 'تحديث النصوص الثابتة عبر المنصة بشكل فوري',
      translateContent: 'ترجمة المحتوى',
      valueEn: 'الترجمة الإنجليزية',
      valueAr: 'الترجمة العربية',
      lastUpdated: 'آخر تحديث',
      configureNode: 'تكوين الوحدة',
      activeNodeDesc: 'وحدة التحكم هذه نشطة. واجهة الإدارة تعمل بناءً على توفر الموارد.',
      gaLabel: 'معرف Google Analytics (GA4)',
      gscLabel: 'وسم التحقق من Google Search Console',
      keywordsLabel: 'الكلمات المفتاحية (عام)',
      descLabel: 'وصف الموقع (عام)'
    },
    status: { pending: 'قيد الانتظار', completed: 'مكتمل', cancelled: 'ملغي', open: 'مفتوح', in_progress: 'قيد التنفيذ', closed: 'مغلق' },
    store: { viewDetails: 'تفاصيل النظام', customPrice: 'طلب عرض سعر', requestQuote: 'طلب عرض سعر' },
    blog: { readMore: 'اقرأ المحتوى كاملاً', backToBlog: 'العودة للمدونة', videoHeader: 'رؤى تقنية' },
    sections: { latestServices: 'حلولنا التقنية', latestNews: 'مدونة التكنولوجيا', stats: 'تأثيرنا العالمي', products: 'الأنظمة', whyScada: 'لماذا سكاد تيك؟' },
    whyScada: {
        expertTitle: 'فريق خبير',
        expertDesc: 'مهندسون متخصصون في التصميم والبرمجة والشبكات والأمن السيبراني.',
        customTitle: 'حلول مخصصة',
        customDesc: 'نبني ما تحتاجه أعمالك بالضبط لضمان التميز والنمو.',
        supportTitle: 'دعم فني 24/7',
        supportDesc: 'نحن هنا دائماً لضمان سير أنظمتك بسلاسة وبأعلى كفاءة.'
    }
  }
};
