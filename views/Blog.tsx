
import React from 'react';
import { BlogPost, Language } from '../types';
import { Calendar, ArrowRight } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface BlogProps {
  lang: Language;
  posts: BlogPost[];
  onPostSelect: (id: number) => void;
}

const Blog: React.FC<BlogProps> = ({ lang, posts, onPostSelect }) => {
  const isRTL = lang === 'ar';
  const t = TRANSLATIONS[lang].blog;

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
             {lang === 'en' ? 'Latest Tech Insights' : 'أحدث الرؤى التقنية'}
          </h2>
          <p className="mt-4 text-gray-600">
            {lang === 'en' ? 'Updates from our engineering team.' : 'تحديثات من فريق الهندسة لدينا.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col group cursor-pointer" onClick={() => onPostSelect(post.id)}>
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt="Blog post" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors"></div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {lang === 'en' ? post.title_en : post.title_ar}
                </h3>
                <p className="text-gray-600 mb-6 flex-1 text-sm leading-relaxed line-clamp-3">
                  {lang === 'en' ? post.excerpt_en : post.excerpt_ar}
                </p>
                <div className="text-primary font-semibold flex items-center gap-2 transition-all self-start">
                  {t.readMore}
                  {isRTL ? <ArrowRight className="h-4 w-4 rotate-180" /> : <ArrowRight className="h-4 w-4" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
