import { useEffect, useState } from 'react';
import { GraduationCap, ArrowRight, BookOpen, Building2 } from 'lucide-react';
import IndividualLearnerLogin from './IndividualLearnerLogin';
import CollegeJoinLogin from './CollegeJoinLogin';

interface StudentLoginProps {
  onBackClick: () => void;
  onLoginSuccess: () => void;
}

export default function StudentLogin({ onBackClick, onLoginSuccess }: StudentLoginProps) {
  const [selectedOption, setSelectedOption] = useState<'none' | 'individual' | 'college'>('none');
  const [visibleCards, setVisibleCards] = useState(false);

  useEffect(() => {
    setVisibleCards(true);
  }, []);

  if (selectedOption === 'individual') {
    return <IndividualLearnerLogin onBack={() => setSelectedOption('none')} onLoginSuccess={onLoginSuccess} />;
  }

  if (selectedOption === 'college') {
    return <CollegeJoinLogin onBack={() => setSelectedOption('none')} onLoginSuccess={onLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <style>{`
        @keyframes slideInFromTop {
          from {
            opacity: 0;
            transform: translateY(-40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes cardSlideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes cardFlip {
          0%, 100% {
            transform: perspective(1000px) rotateY(0deg);
          }
          50% {
            transform: perspective(1000px) rotateY(5deg);
          }
        }
        .animate-slide-in-top {
          animation: slideInFromTop 0.6s ease-out;
        }
        .animate-card-slide {
          animation: cardSlideIn 0.6s ease-out;
        }
        .animate-card-flip {
          animation: cardFlip 4s ease-in-out infinite;
        }
      `}</style>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-40 h-40 bg-slate-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-slate-600 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
      </div>

      <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-8">
        <button
          onClick={onBackClick}
          className="fixed top-6 left-6 sm:top-8 sm:left-8 px-4 sm:px-6 py-2 sm:py-3 bg-slate-900/10 hover:bg-slate-900/20 text-slate-900 rounded-lg backdrop-blur-md transition-all duration-300 font-medium text-sm sm:text-base border border-slate-200"
        >
          ← Back
        </button>

        <div className="max-w-6xl w-full mt-12 sm:mt-0">
          <div className="text-center mb-12 sm:mb-20 animate-slide-in-top">
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-2xl">
                <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 sm:mb-4">Welcome Students</h1>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">Choose how you want to start your learning journey</p>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 transition-all duration-500 ${visibleCards ? 'opacity-100' : 'opacity-0'}`}>
            <div
              className="group relative animate-card-slide cursor-pointer"
              onClick={() => setSelectedOption('individual')}
              style={{ animationDelay: '0.1s' }}
            >
              <div className="absolute -inset-0.5 bg-slate-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-all duration-300 blur-sm"></div>
              <div className="relative bg-white p-8 sm:p-10 rounded-2xl border-2 border-slate-200 group-hover:border-slate-400 transition-all duration-500 hover:shadow-2xl overflow-hidden group-hover:animate-card-flip">
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-100 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>

                <div className="relative z-10">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-slate-200 transition-colors duration-300">
                    <BookOpen className="w-10 h-10 sm:w-12 sm:h-12 text-slate-800" />
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4">Individual Learner</h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
                    Learn at your own pace with AI-powered courses and get direct placement opportunities
                  </p>

                  <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                    <div className="flex items-center gap-3 text-slate-700 text-sm sm:text-base">
                      <span className="text-slate-800">✓</span> Email & Password Login
                    </div>
                    <div className="flex items-center gap-3 text-slate-700 text-sm sm:text-base">
                      <span className="text-slate-800">✓</span> Personalized Learning Path
                    </div>
                    <div className="flex items-center gap-3 text-slate-700 text-sm sm:text-base">
                      <span className="text-slate-800">✓</span> Career Support 24/7
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-900 font-semibold group-hover:gap-3 transition-all duration-300">
                    Get Started <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group relative animate-card-slide cursor-pointer"
              onClick={() => setSelectedOption('college')}
              style={{ animationDelay: '0.2s' }}
            >
              <div className="absolute -inset-0.5 bg-slate-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-all duration-300 blur-sm"></div>
              <div className="relative bg-white p-8 sm:p-10 rounded-2xl border-2 border-slate-200 group-hover:border-slate-400 transition-all duration-500 hover:shadow-2xl overflow-hidden group-hover:animate-card-flip">
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-100 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>

                <div className="relative z-10">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-slate-200 transition-colors duration-300">
                    <Building2 className="w-10 h-10 sm:w-12 sm:h-12 text-slate-800" />
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4">Join Through College</h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
                    Join with your college credentials and get access to institution-wide programs
                  </p>

                  <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                    <div className="flex items-center gap-3 text-slate-700 text-sm sm:text-base">
                      <span className="text-slate-800">✓</span> College Code Required
                    </div>
                    <div className="flex items-center gap-3 text-slate-700 text-sm sm:text-base">
                      <span className="text-slate-800">✓</span> Institutional Support
                    </div>
                    <div className="flex items-center gap-3 text-slate-700 text-sm sm:text-base">
                      <span className="text-slate-800">✓</span> Special Offers
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-900 font-semibold group-hover:gap-3 transition-all duration-300">
                    Get Started <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
