import { useEffect, useState } from 'react';
import { CheckCircle2, Users, TrendingUp, Code, Zap, Building2, GraduationCap, Briefcase, Award } from 'lucide-react';
import StudentLogin from './components/StudentLogin';
import PlacementOfficerLogin from './components/PlacementOfficerLogin';
import RecruiterLogin from './components/RecruiterLogin';
import StudentDashboard from './components/dashboards/StudentDashboard';
import PlacementOfficerDashboard from './components/dashboards/PlacementOfficerDashboard';
import RecruiterDashboard from './components/dashboards/RecruiterDashboard';
import { supabase } from './lib/supabaseClient';

function App() {
  const [showStudentLogin, setShowStudentLogin] = useState(false);
  const [showPlacementOfficerLogin, setShowPlacementOfficerLogin] = useState(false);
  const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [roleSelectionCallback, setRoleSelectionCallback] = useState<((role: string) => void) | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [animatedText, setAnimatedText] = useState('');
  const [visibleSections, setVisibleSections] = useState({
    hero: false,
    features: false,
    paths: false
  });
  const fullText = 'Launch Your Future';

  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        await fetchUserRole(data.session.user.id);
        setIsAuthenticated(true);
      }
    };
    checkAuth();
  }, []);

  const fetchUserRole = async (userId: string) => {
    try {
      const { data: student } = await supabase
        .from('student_profiles')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle();
      if (student) {
        setUserRole('student');
        return;
      }

      const { data: officer } = await supabase
        .from('placement_officers')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle();
      if (officer) {
        setUserRole('placement_officer');
        return;
      }

      const { data: recruiter } = await supabase
        .from('recruiters')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle();
      if (recruiter) {
        setUserRole('recruiter');
        return;
      }
    } catch (err) {
      console.error('Error fetching user role:', err);
    }
  };

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setAnimatedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setVisibleSections(prev => ({ ...prev, hero: true }));

    const featureTimer = setTimeout(() => {
      setVisibleSections(prev => ({ ...prev, features: true }));
    }, 300);

    const pathTimer = setTimeout(() => {
      setVisibleSections(prev => ({ ...prev, paths: true }));
    }, 600);

    return () => {
      clearTimeout(featureTimer);
      clearTimeout(pathTimer);
    };
  }, []);

  const handleLoginSuccess = async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      await fetchUserRole(data.user.id);
      setIsAuthenticated(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
  };

  const handleRoleSelect = (role: string) => {
    setShowRoleSelection(false);
    if (role === 'student') {
      setShowStudentLogin(true);
    } else if (role === 'placement_officer') {
      setShowPlacementOfficerLogin(true);
    } else if (role === 'recruiter') {
      setShowRecruiterLogin(true);
    }
    if (roleSelectionCallback) {
      roleSelectionCallback(role);
      setRoleSelectionCallback(null);
    }
  };

  if (isAuthenticated && userRole === 'student') {
    return <StudentDashboard onLogout={handleLogout} />;
  }

  if (isAuthenticated && userRole === 'placement_officer') {
    return <PlacementOfficerDashboard onLogout={handleLogout} />;
  }

  if (isAuthenticated && userRole === 'recruiter') {
    return <RecruiterDashboard onLogout={handleLogout} />;
  }

  if (showStudentLogin) {
    return <StudentLogin onBackClick={() => setShowStudentLogin(false)} onLoginSuccess={handleLoginSuccess} />;
  }

  if (showPlacementOfficerLogin) {
    return <PlacementOfficerLogin onBack={() => setShowPlacementOfficerLogin(false)} onLoginSuccess={handleLoginSuccess} />;
  }

  if (showRecruiterLogin) {
    return <RecruiterLogin onBack={() => setShowRecruiterLogin(false)} onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <style>{`
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes shimmer {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 30px rgba(51, 65, 85, 0.1);
          }
          50% {
            box-shadow: 0 0 50px rgba(51, 65, 85, 0.2);
          }
        }
        .animate-slide-in-down {
          animation: slideInDown 0.6s ease-out;
        }
        .animate-slide-in-up {
          animation: slideInUp 0.6s ease-out;
        }
        .animate-fade-in-scale {
          animation: fadeInScale 0.6s ease-out;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
      `}</style>

      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50 animate-slide-in-down">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center shadow-lg">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">SmartLearn & PlaceHub</h1>
              <p className="text-xs text-slate-600 tracking-wide">Learn • Grow • Get Placed</p>
            </div>
          </div>
          <button className="px-6 py-2 border-2 border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all duration-300 font-medium">
            Admin Portal
          </button>
        </div>
      </header>

      <section className={`min-h-screen flex items-center pt-20 transition-opacity duration-700 ${visibleSections.hero ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          <div className="animate-slide-in-up">
            <div className="space-y-4 mb-8">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">Learn,</h2>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">Build,</h2>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent leading-tight">
                {animatedText}
                <span className="animate-pulse">|</span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
              Master in-demand skills through AI-powered learning. Get direct access to top recruiters and accelerate your career journey with real placement opportunities.
            </p>

            <div className="space-y-3 sm:space-y-4 mb-10">
              <div className="flex items-center gap-3 group">
                <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-slate-700">8+ industry-expert courses</span>
              </div>
              <div className="flex items-center gap-3 group">
                <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-slate-700">Real-time progress analytics</span>
              </div>
              <div className="flex items-center gap-3 group">
                <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-slate-700">Direct recruiter network access</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => setShowRoleSelection(true)} className="px-8 py-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 font-semibold">
                Start Learning Free
              </button>
              <button onClick={() => setShowRoleSelection(true)} className="px-8 py-4 border-2 border-slate-300 text-slate-700 rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-all duration-300 font-semibold">
                Explore Courses
              </button>
            </div>
          </div>

          <div className="relative animate-fade-in-scale">
            <div className="absolute -inset-6 bg-gradient-to-br from-blue-100 to-slate-100 rounded-3xl blur-3xl opacity-40 animate-glow"></div>
            <div className="absolute -inset-4 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-50 rounded-3xl blur-2xl opacity-30 animate-shimmer"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500 border-2 border-white/50 animate-float">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900/0 via-transparent to-slate-900/20 pointer-events-none"></div>
              <img
                src="https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Students studying together"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      <section className={`min-h-screen flex items-center bg-gradient-to-b from-slate-50 to-white transition-opacity duration-700 ${visibleSections.features ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="text-center mb-16 animate-slide-in-up">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">Why Choose Us</h2>
            <p className="text-slate-600 text-lg">Comprehensive features designed for your success</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-slate-400 border-2 border-slate-200 transition-all duration-500 hover:-translate-y-2 animate-fade-in-scale">
              <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-slate-200 transition-all duration-300">
                <Users className="w-7 h-7 text-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Live Community</h3>
              <p className="text-slate-600 leading-relaxed">Connect with peers, mentors and industry professionals</p>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-slate-400 border-2 border-slate-200 transition-all duration-500 hover:-translate-y-2 animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
              <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-slate-200 transition-all duration-300">
                <TrendingUp className="w-7 h-7 text-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Smart Analytics</h3>
              <p className="text-slate-600 leading-relaxed">Real-time progress tracking and personalized insights</p>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-slate-400 border-2 border-slate-200 transition-all duration-500 hover:-translate-y-2 animate-fade-in-scale" style={{ animationDelay: '0.2s' }}>
              <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-slate-200 transition-all duration-300">
                <Code className="w-7 h-7 text-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Hands-on Projects</h3>
              <p className="text-slate-600 leading-relaxed">Build real-world applications for your portfolio</p>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-slate-400 border-2 border-slate-200 transition-all duration-500 hover:-translate-y-2 animate-fade-in-scale" style={{ animationDelay: '0.3s' }}>
              <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-slate-200 transition-all duration-300">
                <Zap className="w-7 h-7 text-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Expert Mentorship</h3>
              <p className="text-slate-600 leading-relaxed">Learn from industry veterans and career coaches</p>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-slate-400 border-2 border-slate-200 transition-all duration-500 hover:-translate-y-2 animate-fade-in-scale" style={{ animationDelay: '0.4s' }}>
              <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Recruiter Access</h3>
              <p className="text-slate-600 leading-relaxed">Direct connections with 500+ hiring companies</p>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-slate-400 border-2 border-slate-200 transition-all duration-500 hover:-translate-y-2 animate-fade-in-scale" style={{ animationDelay: '0.5s' }}>
              <div className="w-14 h-14 bg-slate-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-slate-200 transition-all duration-300">
                <Award className="w-7 h-7 text-slate-700" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Career Support</h3>
              <p className="text-slate-600 leading-relaxed">Resume review, interview prep, and career guidance</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`min-h-screen flex items-center bg-gradient-to-b from-white to-slate-50 transition-opacity duration-700 ${visibleSections.paths ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
          <div className="text-center mb-16 animate-slide-in-up">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">Choose Your Path</h2>
            <p className="text-slate-600 text-lg">Select your role to access features designed specifically for you</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-6">
            <div className="group bg-white border-2 border-slate-200 p-8 rounded-2xl hover:border-slate-400 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 flex flex-col h-full animate-fade-in-scale">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-slate-200 transition-all duration-300">
                <GraduationCap className="w-9 h-9 text-slate-700" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-3">I'm a Student</h3>
              <p className="text-slate-600 mb-6 flex-grow">Master in-demand skills and land your dream job</p>

              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm lg:text-base">AI-Powered Learning</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm lg:text-base">Progress Analytics</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm lg:text-base">Direct Placement Access</span>
                </div>
              </div>

              <button onClick={() => setShowStudentLogin(true)} className="w-full py-3 bg-slate-900 text-white rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 font-semibold mt-auto border border-slate-800">
                Get Started
              </button>
            </div>

            <div className="group bg-white border-2 border-slate-200 p-8 rounded-2xl hover:border-slate-400 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 flex flex-col h-full animate-fade-in-scale" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-slate-200 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-slate-300 transition-all duration-300">
                <Briefcase className="w-9 h-9 text-slate-700" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-3">Placement Officer</h3>
              <p className="text-slate-600 mb-6 flex-grow">Manage students and coordinate with recruiters</p>

              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm lg:text-base">Student Dashboard</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm lg:text-base">Test & Quiz Creator</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm lg:text-base">Drive Manager</span>
                </div>
              </div>

              <button onClick={() => setShowPlacementOfficerLogin(true)} className="w-full py-3 bg-slate-800 text-white rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 font-semibold mt-auto border border-slate-700">
                Get Started
              </button>
            </div>

            <div className="group bg-white border-2 border-slate-200 p-8 rounded-2xl hover:border-slate-400 transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 flex flex-col h-full animate-fade-in-scale" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300">
                <Building2 className="w-9 h-9 text-white" />
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-3">I'm a Recruiter</h3>
              <p className="text-slate-600 mb-6 flex-grow">Find and hire the best talent for your company</p>

              <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm lg:text-base">Smart Search</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm lg:text-base">Skill Analytics</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-800 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm lg:text-base">Quick Hiring</span>
                </div>
              </div>

              <button onClick={() => setShowRecruiterLogin(true)} className="w-full py-3 bg-slate-900 text-white rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 font-semibold mt-auto border border-slate-800">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {showRoleSelection && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4 py-8">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 sm:p-12 border-2 border-slate-200 animate-fade-in-scale">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2 text-center">Who are you?</h2>
            <p className="text-slate-600 text-center mb-8">Select your role to continue</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => handleRoleSelect('student')}
                className="p-6 border-2 border-slate-200 rounded-xl hover:border-slate-400 hover:bg-slate-50 transition-all duration-300 text-center group"
              >
                <GraduationCap className="w-12 h-12 text-slate-700 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-slate-900 mb-2">Student</h3>
                <p className="text-sm text-slate-600">Learn and grow</p>
              </button>

              <button
                onClick={() => handleRoleSelect('placement_officer')}
                className="p-6 border-2 border-slate-200 rounded-xl hover:border-slate-400 hover:bg-slate-50 transition-all duration-300 text-center group"
              >
                <Briefcase className="w-12 h-12 text-slate-700 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-slate-900 mb-2">Placement Officer</h3>
                <p className="text-sm text-slate-600">Manage students</p>
              </button>

              <button
                onClick={() => handleRoleSelect('recruiter')}
                className="p-6 border-2 border-slate-200 rounded-xl hover:border-slate-400 hover:bg-slate-50 transition-all duration-300 text-center group"
              >
                <Building2 className="w-12 h-12 text-slate-700 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-slate-900 mb-2">Recruiter</h3>
                <p className="text-sm text-slate-600">Hire talent</p>
              </button>
            </div>

            <button
              onClick={() => setShowRoleSelection(false)}
              className="w-full mt-8 py-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
