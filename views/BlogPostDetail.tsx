
import React from 'react';
import { BlogPost, Language } from '../types';
import { Calendar, ArrowLeft, ArrowRight, Clock, User, Share2, Youtube } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface BlogPostDetailProps {
  post: BlogPost;
  lang: Language;
  onBack: () => void;
}

const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ post, lang, onBack }) => {
  const isRTL = lang === 'ar';
  const t = TRANSLATIONS[lang].blog;

  // Helper to get YouTube Embed ID
  const getYouTubeID = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoID = post.video_url ? getYouTubeID(post.video_url) : null;

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-primary mb-8 font-medium transition-colors"
        >
          {isRTL ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
          {t.backToBlog}
        </button>

        {/* Article Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <span className="flex items-center gap-1">
               <Calendar className="h-4 w-4" />
               {post.date}
            </span>
            <span className="h-4 w-px bg-gray-300"></span>
            <span className="flex items-center gap-1">
               <Clock className="h-4 w-4" />
               {lang === 'en' ? '5 min read' : '5 دقائق للقراءة'}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            {lang === 'en' ? post.title_en : post.title_ar}
          </h1>
        </div>

        {/* Featured Image */}
        <div className="rounded-2xl overflow-hidden mb-12 shadow-xl">
          <img src={post.image} className="w-full h-auto object-cover max-h-[500px]" alt={post.title_en} />
        </div>

        {/* Content */}
        <div className="prose prose-lg prose-blue max-w-none text-gray-700 leading-relaxed mb-16">
          <p className="font-bold text-xl text-gray-900 mb-8 border-l-4 border-primary pl-4 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-4">
            {lang === 'en' ? post.excerpt_en : post.excerpt_ar}
          </p>
          <div className="whitespace-pre-line">
            {lang === 'en' ? post.content_en : post.content_ar}
          </div>
        </div>

        {/* Embedded Video */}
        {videoID && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Youtube className="text-red-600 h-8 w-8" />
              {t.videoHeader}
            </h3>
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-100">
               <iframe
                 width="100%"
                 height="100%"
                 src={`https://www.youtube.com/embed/${videoID}`}
                 title="YouTube video player"
                 frameBorder="0"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                 allowFullScreen
               ></iframe>
            </div>
          </div>
        )}

        {/* Share Section */}
        <div className="border-t border-gray-100 pt-8 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-primary">
                 <User className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">{lang === 'en' ? 'Editorial Team' : 'فريق التحرير'}</p>
                <p className="text-xs text-gray-500">Scada Tech</p>
              </div>
           </div>
           <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-colors">
              <Share2 className="h-4 w-4" />
              {lang === 'en' ? 'Share Article' : 'مشاركة المقال'}
           </button>
        </div>
      </div>
    </div>
  );
};

export default BlogPostDetail;
