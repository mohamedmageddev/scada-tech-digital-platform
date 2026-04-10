
import React from 'react';
import { Course, Language } from '../types';
import { BookOpen, Video, Clock, Star, Users, ArrowRight, PlayCircle, Award, ArrowLeft } from 'lucide-react';

interface EducationProps {
  lang: Language;
  onNavigate: (page: string) => void;
  courses: Course[];
}

const Education: React.FC<EducationProps> = ({ lang, onNavigate, courses }) => {
  const isRTL = lang === 'ar';

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-blue-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/90 z-10"></div>
        <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1600&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover" alt="Education" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-800 border border-blue-700 text-blue-200 text-sm font-semibold mb-4">
            {lang === 'en' ? 'Scada Academy' : 'أكاديمية سكاد'}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {lang === 'en' ? 'Unlock Your Potential' : 'اطلق العنان لإمكاناتك'}
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            {lang === 'en' 
              ? 'Join thousands of learners mastering the latest tech skills in development, security, and cloud computing.' 
              : 'انضم لآلاف المتعلمين الذين يتقنون أحدث المهارات التقنية في التطوير والأمن والحوسبة السحابية.'}
          </p>
          <button 
            onClick={() => onNavigate('contact')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform hover:scale-105"
          >
             {lang === 'en' ? 'Start Learning Today' : 'ابدأ التعلم اليوم'}
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  <div>
                      <div className="text-3xl font-bold text-blue-600 mb-1">50+</div>
                      <div className="text-sm text-gray-500">{lang === 'en' ? 'Courses' : 'دورة تدريبية'}</div>
                  </div>
                  <div>
                      <div className="text-3xl font-bold text-blue-600 mb-1">10k+</div>
                      <div className="text-sm text-gray-500">{lang === 'en' ? 'Students' : 'طالب'}</div>
                  </div>
                  <div>
                      <div className="text-3xl font-bold text-blue-600 mb-1">150+</div>
                      <div className="text-sm text-gray-500">{lang === 'en' ? 'Instructors' : 'مدرب خبير'}</div>
                  </div>
                  <div>
                      <div className="text-3xl font-bold text-blue-600 mb-1">4.9</div>
                      <div className="text-sm text-gray-500">{lang === 'en' ? 'Average Rating' : 'متوسط التقييم'}</div>
                  </div>
              </div>
          </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-12">
            <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {lang === 'en' ? 'Featured Courses' : 'الدورات المميزة'}
                </h2>
                <p className="text-gray-600">
                    {lang === 'en' ? 'Hand-picked by our experts for maximum career impact.' : 'مختارة بعناية من قبل خبرائنا لأقصى تأثير وظيفي.'}
                </p>
            </div>
            <button className="hidden md:flex items-center text-blue-600 font-semibold hover:text-blue-700">
                {lang === 'en' ? 'View All Courses' : 'عرض جميع الدورات'}
                {isRTL ? <ArrowLeft className="h-5 w-5 mr-1" /> : <ArrowRight className="h-5 w-5 ml-1" />}
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group border border-gray-100">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={course.image} 
                  alt={lang === 'en' ? course.title_en : course.title_ar} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-blue-800">
                    {lang === 'en' ? course.level_en : course.level_ar}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        <span>{lang === 'en' ? '12 Lessons' : '12 درس'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{course.duration}</span>
                    </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  {lang === 'en' ? course.title_en : course.title_ar}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
                  {lang === 'en' ? course.description_en : course.description_ar}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                    <div className="flex items-center gap-1 text-orange-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-sm font-bold text-gray-700">{course.rating}</span>
                        <span className="text-xs text-gray-400">({course.students})</span>
                    </div>
                    <button 
                      onClick={() => onNavigate('contact')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                        {lang === 'en' ? 'Register Now' : 'سجل الآن'}
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
             <button className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
               {lang === 'en' ? 'View All Courses' : 'عرض جميع الدورات'}
             </button>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="flex gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 flex-shrink-0">
                          <Award className="h-6 w-6" />
                      </div>
                      <div>
                          <h4 className="font-bold text-gray-900 mb-2">{lang === 'en' ? 'Certified Certificates' : 'شهادات معتمدة'}</h4>
                          <p className="text-sm text-gray-500">{lang === 'en' ? 'Earn certificates upon completion to showcase your skills.' : 'احصل على شهادات عند الإكمال لعرض مهاراتك.'}</p>
                      </div>
                  </div>
                  <div className="flex gap-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 flex-shrink-0">
                          <Video className="h-6 w-6" />
                      </div>
                      <div>
                          <h4 className="font-bold text-gray-900 mb-2">{lang === 'en' ? 'HD Video Lessons' : 'دروس فيديو عالية الجودة'}</h4>
                          <p className="text-sm text-gray-500">{lang === 'en' ? 'High definition video content available 24/7.' : 'محتوى فيديو عالي الدقة متاح على مدار 24/7.'}</p>
                      </div>
                  </div>
                  <div className="flex gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                          <Users className="h-6 w-6" />
                      </div>
                      <div>
                          <h4 className="font-bold text-gray-900 mb-2">{lang === 'en' ? 'Expert Community' : 'مجتمع الخبراء'}</h4>
                          <p className="text-sm text-gray-500">{lang === 'en' ? 'Connect with instructors and peers for support.' : 'تواصل مع المدربين والزملاء للحصول على الدعم.'}</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Education;
