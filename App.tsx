
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TopBar from './components/TopBar';
import Footer from './components/Footer';
import Landing from './views/Landing';
import Services from './views/Services';
import Products from './views/Products';
import Education from './views/Education';
import Dashboard from './views/Dashboard';
import AdminDashboard from './views/AdminDashboard';
import Login from './views/Login';
import About from './views/About';
import Blog from './views/Blog';
import BlogPostDetail from './views/BlogPostDetail';
import Contact from './views/Contact';
import ProductDetails from './views/ProductDetails';
import Checkout from './views/Checkout';
import ScrollToTop from './components/ScrollToTop';
import { Language, Product, BlogPost, Course, CMSContent, Service } from './types';
import { MOCK_PRODUCTS, INITIAL_BLOG_POSTS, INITIAL_COURSES, INITIAL_CMS_DATA, SERVICES, TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [currentView, setCurrentView] = useState('home');
  const [userRole, setUserRole] = useState<'guest' | 'client' | 'admin'>('guest');
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Global Content State
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [cmsContent, setCmsContent] = useState<CMSContent[]>(INITIAL_CMS_DATA);
  const [services, setServices] = useState<Service[]>(SERVICES);

  // --- Global Scroll Reset on Navigation ---
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [currentView, selectedPostId, selectedProductId]);

  // --- SEO & Analytics Injection Logic ---
  useEffect(() => {
    // 1. Set RTL/LTR and HTML Lang
    document.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    // 2. Dynamic SEO Update based on Current View
    const siteName = lang === 'en' ? 'Scada Tech' : 'سكاد تيك';
    let title = `${siteName} | Digital Solutions & Cybersecurity`;
    let description = cmsContent.find(c => c.key === 'site_description')?.[lang === 'en' ? 'value_en' : 'value_ar'] || '';
    let keywords = cmsContent.find(c => c.key === 'site_keywords')?.[lang === 'en' ? 'value_en' : 'value_ar'] || '';

    if (currentView === 'blog_detail' && selectedPostId) {
      const post = blogPosts.find(p => p.id === selectedPostId);
      if (post) {
        title = `${lang === 'en' ? post.title_en : post.title_ar} | ${siteName}`;
        description = lang === 'en' ? post.excerpt_en : post.excerpt_ar;
      }
    } else if (currentView === 'product_detail' && selectedProductId) {
      const prod = products.find(p => p.id === selectedProductId);
      if (prod) {
        title = `${lang === 'en' ? prod.title_en : prod.title_ar} | ${siteName}`;
        description = lang === 'en' ? prod.description_en : prod.description_ar;
      }
    } else {
        const viewTitle = TRANSLATIONS[lang].nav[currentView] || '';
        if (viewTitle) title = `${viewTitle} | ${siteName}`;
    }

    document.title = title;

    // Update Meta Tags
    const updateMeta = (name: string, content: string, property: boolean = false) => {
        let el = document.querySelector(property ? `meta[property="${name}"]` : `meta[name="${name}"]`);
        if (!el) {
            el = document.createElement('meta');
            if (property) el.setAttribute('property', name);
            else el.setAttribute('name', name);
            document.head.appendChild(el);
        }
        el.setAttribute('content', content);
    };

    updateMeta('description', description);
    updateMeta('keywords', keywords);
    updateMeta('og:title', title, true);
    updateMeta('og:description', description, true);

    // 3. Analytics Injection (Google Tag)
    const gaId = cmsContent.find(c => c.key === 'ga_tracking_id')?.value_en;
    if (gaId && gaId.startsWith('G-')) {
        if (!document.getElementById('google-analytics')) {
            const script1 = document.createElement('script');
            script1.id = 'google-analytics';
            script1.async = true;
            script1.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
            document.head.appendChild(script1);

            const script2 = document.createElement('script');
            script2.innerHTML = `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
            `;
            document.head.appendChild(script2);
        }
    }
  }, [lang, currentView, selectedPostId, selectedProductId, cmsContent]);

  const handlePostSelect = (id: number) => {
    setSelectedPostId(id);
    setCurrentView('blog_detail');
  };

  const handleProductSelect = (id: string) => {
    setSelectedProductId(id);
    setCurrentView('product_detail');
  };

  const handleBuyRequest = (product: Product) => {
    setSelectedProductId(product.id);
    setCurrentView('checkout');
  };

  // Main View Router
  const renderView = () => {
    if (currentView === 'login') {
      return <Login 
        lang={lang} 
        onLogin={(role) => {
          setUserRole(role);
          setCurrentView('dashboard');
        }} 
        onNavigate={setCurrentView}
      />;
    }

    if (userRole === 'client' && currentView === 'dashboard') {
      return <Dashboard lang={lang} onLogout={() => {
          setUserRole('guest');
          setCurrentView('home');
      }} />;
    }

    if (userRole === 'admin' && currentView === 'dashboard') {
      return <AdminDashboard 
        lang={lang} 
        setLang={setLang} 
        onLogout={() => {
          setUserRole('guest');
          setCurrentView('home');
        }}
        products={products}
        setProducts={setProducts}
        blogPosts={blogPosts}
        setBlogPosts={setBlogPosts}
        courses={courses}
        setCourses={setCourses}
        cmsContent={cmsContent}
        setCmsContent={setCmsContent}
        services={services}
        setServices={setServices}
      />;
    }

    switch (currentView) {
      case 'services': return <Services lang={lang} services={services} onNavigate={setCurrentView} />;
      case 'products': return <Products lang={lang} products={products} onProductSelect={handleProductSelect} />;
      case 'product_detail':
        const prod = products.find(p => p.id === selectedProductId);
        return prod ? <ProductDetails product={prod} lang={lang} onBack={() => setCurrentView('products')} onBuy={handleBuyRequest} /> : null;
      case 'checkout':
        const checkoutProd = products.find(p => p.id === selectedProductId);
        return checkoutProd ? <Checkout product={checkoutProd} lang={lang} onBack={() => setCurrentView('product_detail')} onComplete={() => setCurrentView('products')} /> : null;
      case 'education': return <Education lang={lang} onNavigate={setCurrentView} courses={courses} />;
      case 'about': return <About lang={lang} cmsContent={cmsContent} />;
      case 'blog': return <Blog lang={lang} posts={blogPosts} onPostSelect={handlePostSelect} />;
      case 'blog_detail': 
        const post = blogPosts.find(p => p.id === selectedPostId);
        return post ? <BlogPostDetail post={post} lang={lang} onBack={() => setCurrentView('blog')} /> : null;
      case 'contact': return <Contact lang={lang} cmsContent={cmsContent} />;
      case 'home':
      default:
        return <Landing 
          lang={lang} 
          products={products}
          services={services}
          blogPosts={blogPosts} 
          cmsContent={cmsContent} 
          onNavigate={setCurrentView}
          onPostSelect={handlePostSelect}
          onProductSelect={handleProductSelect}
        />;
    }
  };

  const handleLoginClick = () => {
    if (userRole !== 'guest') {
      setCurrentView('dashboard');
    } else {
      setCurrentView('login');
    }
  };

  // Condition updated: login now shows navbar and footer
  const showPublicLayout = currentView !== 'dashboard' || userRole === 'guest';

  return (
    <div className={`min-h-screen bg-white flex flex-col ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}>
      {showPublicLayout && (
        <>
          <TopBar lang={lang} cmsContent={cmsContent} />
          <Navbar 
            lang={lang} 
            setLang={setLang} 
            isLoggedIn={userRole !== 'guest'}
            onLoginClick={handleLoginClick}
            onNavigate={setCurrentView}
            cmsContent={cmsContent}
          />
        </>
      )}
      <div className="flex-grow">{renderView()}</div>
      <ScrollToTop />
      {showPublicLayout && <Footer lang={lang} cmsContent={cmsContent} />}
    </div>
  );
};

export default App;
