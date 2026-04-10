import React, { useState, useEffect, useRef } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { 
  Users, DollarSign, LayoutDashboard, ShoppingCart, 
  FileText, Plus, Search, Globe, LogOut,
  Edit, Trash2, X, Target, ShieldAlert, 
  Package, Image as ImageIcon, File as FileIcon, 
  Upload, CheckCircle, BookOpen, Layers, 
  Monitor, Sun, Moon, Copy, FileSpreadsheet, Presentation, Palette,
  Video, Server, Settings as SettingsIcon, Link as LinkIcon, Briefcase, Shield,
  Phone, Mail, Calendar, Info, Key, ShieldCheck, UserPlus, RefreshCw, Lock
} from 'lucide-react';
import { TRANSLATIONS, MOCK_ORDERS, MOCK_LEADS, MOCK_MEDIA } from '../constants';
import { Language, Product, BlogPost, Course, CMSContent, MediaItem, Service, Lead } from '../types';

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Admin' | 'Manager' | 'Editor' | 'Viewer';
  status: 'active' | 'suspended';
  lastLogin: string;
}

const ROLES_CONFIG: Record<string, { color: string, desc_ar: string }> = {
  'Super Admin': { color: 'bg-red-600', desc_ar: 'صلاحيات كاملة للنظام' },
  'Admin': { color: 'bg-blue-600', desc_ar: 'إدارة العمليات والمستخدمين' },
  'Manager': { color: 'bg-green-600', desc_ar: 'إدارة المحتوى والتقارير' },
  'Editor': { color: 'bg-purple-600', desc_ar: 'تعديل المحتوى فقط' },
  'Viewer': { color: 'bg-gray-500', desc_ar: 'عرض البيانات فقط' }
};

const INITIAL_USERS: SystemUser[] = [
  { id: '1', name: 'عثمان عرفات', email: 'admin@scada.com', role: 'Super Admin', status: 'active', lastLogin: '2023-11-01 10:00' },
  { id: '2', name: 'أحمد علي', email: 'ahmed@scada.com', role: 'Editor', status: 'active', lastLogin: '2023-11-02 14:20' },
  { id: '3', name: 'سارة محمود', email: 'sara@scada.com', role: 'Viewer', status: 'suspended', lastLogin: '2023-10-15 09:00' }
];

interface AdminDashboardProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onLogout: () => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  blogPosts: BlogPost[];
  setBlogPosts: (posts: BlogPost[]) => void;
  courses: Course[];
  setCourses: (courses: Course[]) => void;
  cmsContent: CMSContent[];
  setCmsContent: (content: CMSContent[]) => void;
  services: Service[];
  setServices: (services: Service[]) => void;
}

type AdminView = 'overview' | 'products' | 'services' | 'leads' | 'blog' | 'education' | 'media' | 'security' | 'page_cms' | 'seo' | 'identity';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  lang, setLang, onLogout,
  products, setProducts,
  blogPosts, setBlogPosts,
  courses, setCourses,
  cmsContent, setCmsContent,
  services, setServices
}) => {
  const [currentView, setCurrentView] = useState<AdminView>('overview');
  const [activePageSection, setActivePageSection] = useState<string>('About');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>(INITIAL_USERS);
  const [userModal, setUserModal] = useState<SystemUser | null>(null);
  const [passwordModal, setPasswordModal] = useState<SystemUser | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const isRTL = lang === 'ar';
  const t = TRANSLATIONS[lang].dashboard;

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const handleDeleteUser = (id: string) => {
    if (confirm(isRTL ? 'هل أنت متأكد من حذف هذا المستخدم؟' : 'Are you sure you want to delete this user?')) {
      setSystemUsers(systemUsers.filter(u => u.id !== id));
    }
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userModal) return;
    if (isAdding) {
      setSystemUsers([...systemUsers, { ...userModal, id: Date.now().toString(), lastLogin: 'Never' }]);
    } else {
      setSystemUsers(systemUsers.map(u => u.id === userModal.id ? userModal : u));
    }
    setUserModal(null);
    setIsAdding(false);
  };

  const generateSecurePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
    let pass = "";
    for (let i = 0; i < 12; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
    setNewPassword(pass);
  };

  const SystemSecurityModule = () => (
    <div className="space-y-8 animate-fade-in">
       <div className="flex justify-between items-center bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className={isRTL ? 'text-right' : 'text-left'}>
             <h3 className="text-3xl font-black text-black dark:text-white">{isRTL ? 'إدارة الأدوار والصلاحيات' : 'RBAC & Identity'}</h3>
             <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Level 4 Security Clearance Required</p>
          </div>
          <button onClick={() => { setIsAdding(true); setUserModal({ id: '', name: '', email: '', role: 'Viewer', status: 'active', lastLogin: '' }); }} className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-2 shadow-xl hover:bg-blue-700">
             <UserPlus className="w-5 h-5" /> {isRTL ? 'إضافة مستخدم' : 'Add User'}
          </button>
       </div>

       {/* User Management Table */}
       <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
          <table className="w-full text-left" dir={isRTL ? 'rtl' : 'ltr'}>
             <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
                <tr>
                   <th className="px-8 py-6 text-[11px] font-black uppercase tracking-widest text-gray-400">{isRTL ? 'المستخدم' : 'Identity'}</th>
                   <th className="px-8 py-6 text-[11px] font-black uppercase tracking-widest text-gray-400">{isRTL ? 'الدور الوظيفي' : 'Role'}</th>
                   <th className="px-8 py-6 text-[11px] font-black uppercase tracking-widest text-gray-400">{isRTL ? 'الحالة' : 'Status'}</th>
                   <th className="px-8 py-6 text-[11px] font-black uppercase tracking-widest text-gray-400 text-center">{isRTL ? 'إجراءات الأمان' : 'Security Actions'}</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {systemUsers.map(user => (
                   <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-8 py-6">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-black text-xs">{user.name.charAt(0)}</div>
                            <div>
                               <div className="text-sm font-black text-black dark:text-white">{user.name}</div>
                               <div className="text-[10px] text-gray-400 font-bold">{user.email}</div>
                            </div>
                         </div>
                      </td>
                      <td className="px-8 py-6">
                         <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase text-white ${ROLES_CONFIG[user.role].color}`}>
                            {user.role}
                         </span>
                      </td>
                      <td className="px-8 py-6">
                         <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                            <span className="text-[10px] font-black uppercase text-gray-500">{user.status}</span>
                         </div>
                      </td>
                      <td className="px-8 py-6">
                         <div className="flex items-center justify-center gap-2">
                            <button onClick={() => setPasswordModal(user)} className="p-2 text-orange-600 hover:bg-orange-50 rounded-xl" title={isRTL ? 'تعديل كلمة المرور' : 'Reset Password'}><Key className="w-4 h-4" /></button>
                            <button onClick={() => { setIsAdding(false); setUserModal(user); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => handleDeleteUser(user.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl"><Trash2 className="w-4 h-4" /></button>
                         </div>
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
       </div>

       {/* Modals */}
       {userModal && (
          <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">
             <form onSubmit={handleSaveUser} className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-[3rem] shadow-2xl overflow-hidden animate-fade-in" dir={isRTL ? 'rtl' : 'ltr'}>
                <div className="p-10 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                   <h3 className="text-2xl font-black text-black dark:text-white">{isAdding ? (isRTL ? 'مستخدم جديد' : 'New User') : (isRTL ? 'تعديل مستخدم' : 'Edit User')}</h3>
                   <button type="button" onClick={() => setUserModal(null)} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl"><X /></button>
                </div>
                <div className="p-10 space-y-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-gray-400 px-2">{isRTL ? 'الاسم بالكامل' : 'Full Name'}</label>
                      <input required className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 outline-none font-bold text-black dark:text-white" value={userModal.name} onChange={e => setUserModal({...userModal, name: e.target.value})} />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-gray-400 px-2">{isRTL ? 'البريد الإلكتروني' : 'Email Address'}</label>
                      <input required type="email" className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 outline-none font-bold text-black dark:text-white" value={userModal.email} onChange={e => setUserModal({...userModal, email: e.target.value})} />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-gray-400 px-2">{isRTL ? 'الدور' : 'Role'}</label>
                         <select className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 outline-none font-bold text-black dark:text-white" value={userModal.role} onChange={e => setUserModal({...userModal, role: e.target.value as any})}>
                            {Object.keys(ROLES_CONFIG).map(r => <option key={r} value={r}>{r}</option>)}
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase text-gray-400 px-2">{isRTL ? 'الحالة' : 'Status'}</label>
                         <select className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 outline-none font-bold text-black dark:text-white" value={userModal.status} onChange={e => setUserModal({...userModal, status: e.target.value as any})}>
                            <option value="active">Active</option>
                            <option value="suspended">Suspended</option>
                         </select>
                      </div>
                   </div>
                </div>
                <div className="p-10 bg-gray-50 dark:bg-gray-800 flex gap-4">
                   <button type="submit" className="flex-1 bg-blue-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-blue-100">{isRTL ? 'حفظ البيانات' : 'Save User'}</button>
                   <button type="button" onClick={() => setUserModal(null)} className="px-10 bg-white dark:bg-gray-700 text-black dark:text-white py-5 rounded-2xl font-black">{isRTL ? 'إلغاء' : 'Cancel'}</button>
                </div>
             </form>
          </div>
       )}

       {passwordModal && (
          <div className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-md flex items-center justify-center p-6">
             <div className="bg-white dark:bg-gray-900 w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden animate-fade-in" dir={isRTL ? 'rtl' : 'ltr'}>
                <div className="p-10 border-b border-gray-100 dark:border-gray-800 bg-orange-50/30 dark:bg-orange-950/10 flex justify-between items-center">
                   <div className="flex items-center gap-3">
                      <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl"><Lock className="w-6 h-6" /></div>
                      <h3 className="text-xl font-black text-black dark:text-white">{isRTL ? 'تعديل كلمة المرور' : 'Reset Password'}</h3>
                   </div>
                   <button onClick={() => setPasswordModal(null)} className="p-2 text-black dark:text-white"><X /></button>
                </div>
                <div className="p-10 space-y-6">
                   <p className="text-sm font-bold text-gray-500">{isRTL ? `تغيير كلمة المرور للمستخدم: ${passwordModal.name}` : `Resetting password for: ${passwordModal.name}`}</p>
                   <div className="relative">
                      <input 
                        type="text" 
                        className="w-full p-5 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 font-mono font-bold text-center text-blue-600 tracking-widest" 
                        value={newPassword} 
                        onChange={e => setNewPassword(e.target.value)}
                        placeholder="••••••••••••"
                      />
                      <button onClick={generateSecurePassword} className="absolute top-1/2 -translate-y-1/2 left-4 p-2 text-gray-400 hover:text-blue-600 transition-colors"><RefreshCw className="w-5 h-5" /></button>
                   </div>
                   <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-2xl flex gap-3 items-start">
                      <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <p className="text-[10px] font-bold text-blue-700 leading-relaxed">{isRTL ? 'بصفتك Super Admin، يمكنك تجاوز كلمة المرور لأي حساب. سيتم تسجيل هذا الإجراء في سجلات الأمان.' : 'As Super Admin, you can override any account password. This action will be logged.'}</p>
                   </div>
                </div>
                <div className="p-10 bg-gray-50 dark:bg-gray-800 flex gap-4">
                   <button onClick={() => { alert(isRTL ? 'تم تحديث كلمة المرور' : 'Password Updated'); setPasswordModal(null); setNewPassword(''); }} className="flex-1 bg-orange-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-orange-100">{isRTL ? 'تحديث الآن' : 'Apply Now'}</button>
                   <button onClick={() => setPasswordModal(null)} className="px-8 bg-white dark:bg-gray-700 text-black dark:text-white py-4 rounded-2xl font-black">{isRTL ? 'إلغاء' : 'Abort'}</button>
                </div>
             </div>
          </div>
       )}
    </div>
  );

  const renderContentView = () => {
    switch (currentView) {
      case 'overview':
        return (
          <div className="space-y-10 animate-fade-in pb-20">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: t.totalRevenue, value: '$128k', icon: DollarSign, color: 'blue' },
                  { label: t.totalOrders, value: MOCK_ORDERS.length.toString(), icon: ShoppingCart, color: 'green' },
                  { label: t.activeLeads, value: systemUsers.length.toString(), icon: Target, color: 'orange' },
                  // Fixed: Changed undefined 'mediaItems' to 'MOCK_MEDIA'
                  { label: t.mediaAssets, value: MOCK_MEDIA.length.toString(), icon: Layers, color: 'indigo' },
                ].map((kpi, i) => (
                  <div key={i} className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 flex items-center justify-between group shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <p className="text-[10px] font-black uppercase tracking-widest text-black/60 dark:text-gray-400 mb-2">{kpi.label}</p>
                      <h3 className="text-3xl font-black text-black dark:text-white">{kpi.value}</h3>
                    </div>
                    <div className={`p-5 bg-${kpi.color}-50 dark:bg-${kpi.color}-900/20 text-${kpi.color}-600 rounded-3xl group-hover:scale-110 transition-transform`}><kpi.icon className="w-8 h-8" /></div>
                  </div>
                ))}
             </div>
             <div className="bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm h-[32rem]">
                <h3 className="text-xl font-black mb-8 text-black dark:text-white">{t.revenueStream}</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[
                    { name: 'Sat', amount: 2400 }, { name: 'Sun', amount: 1398 }, { name: 'Mon', amount: 9800 },
                    { name: 'Tue', amount: 3908 }, { name: 'Wed', amount: 4800 }, { name: 'Thu', amount: 3800 },
                    { name: 'Fri', amount: 4300 }
                  ]}>
                    <defs>
                      <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/><stop offset="95%" stopColor="#2563eb" stopOpacity={0}/></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#333' : '#eee'} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
                    <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', background: isDarkMode ? '#1a1a1a' : '#fff' }} />
                    <Area type="monotone" dataKey="amount" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorAmt)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
        );

      case 'security': return <SystemSecurityModule />;
      case 'page_cms': return <PageCMSModule />;
      case 'blog': return <ContentListView title={t.blog} list={blogPosts} setter={setBlogPosts} type="Article" fields={[{key: 'title_en', label: 'Title EN'}, {key: 'title_ar', label: 'Title AR'}]} />;
      case 'products': return <ContentListView title={t.products} list={products} setter={setProducts} type="Product" fields={[{key: 'title_en', label: 'Title EN'}, {key: 'title_ar', label: 'Title AR'}]} />;
      case 'services': return <ContentListView title={t.services} list={services} setter={setServices} type="Service" fields={[{key: 'title_en', label: 'Title EN'}, {key: 'title_ar', label: 'Title AR'}]} />;
      default: return <div className="py-40 text-center text-gray-400 font-black uppercase tracking-[0.5em]">{t.activeNodeDesc}</div>;
    }
  };

  const ContentListView = ({ title, list, setter, type, fields }: any) => (
    <div className="space-y-8 animate-fade-in">
        <div className="flex justify-between items-center bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h3 className="text-3xl font-black text-black dark:text-white">{title}</h3>
          </div>
          <button onClick={() => {setIsAdding(true); setEditingItem({});}} className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-2 shadow-xl hover:bg-blue-700">
            <Plus className="w-5 h-5" /> {isRTL ? 'إضافة جديد' : 'New Item'}
          </button>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
          <table className="w-full text-left" dir={isRTL ? 'rtl' : 'ltr'}>
            <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
              <tr>
                <th className="px-8 py-6 text-[11px] font-black uppercase tracking-widest text-gray-400">{isRTL ? 'العنوان' : 'Title'}</th>
                <th className="px-8 py-6 text-[11px] font-black uppercase tracking-widest text-gray-400 text-center">{isRTL ? 'إجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {list.map((item: any) => (
                <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="px-8 py-6 font-bold text-black dark:text-white">{isRTL ? item.title_ar : item.title_en}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-center gap-2">
                       <button onClick={() => setEditingItem(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl"><Edit className="w-4 h-4" /></button>
                       <button onClick={() => { if(confirm('Delete?')) setter(list.filter((i:any)=>i.id !== item.id)) }} className="p-2 text-red-500 hover:bg-red-50 rounded-xl"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );

  const PageCMSModule = () => {
    const pageSections = [
      { key: 'About', label: isRTL ? 'من نحن' : 'About Us', icon: Users },
      { key: 'Contact', label: isRTL ? 'اتصل بنا' : 'Contact Us', icon: Phone },
      { key: 'Newsletter', label: isRTL ? 'القائمة البريدية' : 'Newsletter', icon: Mail }
    ];
    const currentSectionItems = cmsContent.filter(item => item.section === activePageSection);
    return (
      <div className="flex flex-col md:flex-row gap-8 animate-fade-in min-h-[60vh]">
        <div className="w-full md:w-64 bg-white dark:bg-gray-900 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col gap-2 h-fit">
          {pageSections.map((sec) => (
            <button key={sec.key} onClick={() => setActivePageSection(sec.key)} className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${activePageSection === sec.key ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-gray-50'}`}>
              <sec.icon className="w-5 h-5" /> <span>{sec.label}</span>
            </button>
          ))}
        </div>
        <div className="flex-1 space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {currentSectionItems.map((item) => (
              <div key={item.key} className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm group">
                <div className="flex justify-between items-center mb-6">
                  <span className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.key}</span>
                  <button onClick={() => setEditingItem(item)} className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl hover:bg-blue-100"><Edit className="w-5 h-5" /></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm font-bold leading-relaxed">
                  <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-3xl">{item.value_en || 'Empty'}</div>
                  <div className="p-6 bg-blue-50/30 dark:bg-blue-950/20 rounded-3xl text-right font-arabic">{item.value_ar || 'فارغ'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const SidebarItem = ({ id, label, icon: Icon }: { id: AdminView, label: string, icon: any }) => (
    <button onClick={() => {setCurrentView(id); setEditingItem(null); setIsAdding(false);}} className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${currentView === id ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/40' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}>
      <Icon className="h-5 w-5" />
      <span className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>{label}</span>
    </button>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 flex ${isDarkMode ? 'bg-gray-950 text-white' : 'bg-[#f8fafc] text-black'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <aside className={`bg-black w-72 flex flex-col fixed inset-y-0 ${isRTL ? 'right-0 border-l border-white/10' : 'left-0 border-r border-white/10'} z-50 shadow-2xl`}>
         <div className="h-24 flex items-center px-8 border-b border-white/10">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white"><Server className="w-6 h-6" /></div>
               <span className="font-black text-xl tracking-tighter uppercase text-white">SCADA PANEL</span>
            </div>
         </div>
         <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <SidebarItem id="overview" label={t.overview} icon={LayoutDashboard} />
            <div className={`px-4 mt-8 mb-2 text-[10px] font-black text-gray-500 uppercase tracking-widest ${isRTL ? 'text-right' : 'text-left'}`}>{isRTL ? 'المحتوى والصفحات' : 'CONTENT & PAGES'}</div>
            <SidebarItem id="page_cms" label={t.page_cms} icon={FileText} />
            <SidebarItem id="blog" label={t.blog} icon={Monitor} />
            <SidebarItem id="identity" label={t.identity} icon={Palette} />
            <SidebarItem id="seo" label={t.seo} icon={Search} />
            <div className={`px-4 mt-8 mb-2 text-[10px] font-black text-gray-500 uppercase tracking-widest ${isRTL ? 'text-right' : 'text-left'}`}>{isRTL ? 'إدارة النمو' : 'GROWTH'}</div>
            <SidebarItem id="products" label={t.products} icon={Package} />
            <SidebarItem id="services" label={t.services} icon={Layers} />
            <SidebarItem id="education" label={t.education} icon={BookOpen} />
            <div className={`px-4 mt-8 mb-2 text-[10px] font-black text-gray-500 uppercase tracking-widest ${isRTL ? 'text-right' : 'text-left'}`}>{isRTL ? 'إدارة الوصول' : 'ACCESS'}</div>
            <SidebarItem id="security" label={t.security} icon={ShieldCheck} />
         </nav>
         <div className="p-6 border-t border-white/10">
            <button onClick={onLogout} className={`flex items-center gap-3 text-red-500 font-bold text-sm w-full p-4 rounded-2xl hover:bg-red-900/20 transition-all ${isRTL ? 'flex-row-reverse' : ''}`}><LogOut className="w-5 h-5" /> {t.logout}</button>
         </div>
      </aside>

      <main className={`flex-1 transition-all ${isRTL ? 'pr-72' : 'pl-72'}`}>
         <header className="h-24 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 flex justify-between items-center px-12 sticky top-0 z-40">
            <div className={isRTL ? 'text-right' : 'text-left'}>
               <h1 className="text-2xl font-black capitalize text-black dark:text-white">{t[currentView] || currentView}</h1>
               <p className="text-[10px] text-gray-500 dark:text-gray-500 font-black uppercase tracking-widest">{t.controlNode}</p>
            </div>
            <div className="flex items-center gap-4">
               <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl text-black dark:text-gray-300 transition-all hover:bg-blue-50 border border-gray-100 dark:border-gray-700 shadow-sm">
                 {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
               </button>
               <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl text-blue-600 dark:text-blue-400 font-black text-xs uppercase border border-gray-100 dark:border-gray-700 shadow-sm">
                  {lang === 'en' ? 'Arabic' : 'English'}
               </button>
            </div>
         </header>
         <div className="p-12 max-w-7xl mx-auto w-full">
            {renderContentView()}
         </div>
      </main>

      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        .font-arabic { font-family: 'Cairo', sans-serif; }
      `}</style>
    </div>
  );
};

export default AdminDashboard;