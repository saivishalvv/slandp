import { useEffect, useState } from 'react';
import { Mail, Lock, ArrowLeft, Eye, EyeOff, Loader, Building2, User, Briefcase } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface PlacementOfficerLoginProps {
  onBack: () => void;
  onLoginSuccess: () => void;
}

export default function PlacementOfficerLogin({ onBack, onLoginSuccess }: PlacementOfficerLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState('');
  const [designation, setDesignation] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [collegeCode, setCollegeCode] = useState('');
  const [animatedText, setAnimatedText] = useState('');
  const fullText = 'Launch Your Future';

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setAnimatedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  const generateCollegeCode = async () => {
    const emailTimestamp = `${email}${Date.now()}`;
    const encoder = new TextEncoder();
    const data = encoder.encode(emailTimestamp);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex.substring(0, 12).toUpperCase();
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isSignUp) {
        if (!fullName || !designation || !collegeName) {
          setError('All fields are required');
          setLoading(false);
          return;
        }

        const generatedCode = await generateCollegeCode();

        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              designation,
              college_name: collegeName,
              college_code: generatedCode,
              role: 'placement_officer',
            },
          },
        });

        if (signUpError) {
          setError(signUpError.message);
          setLoading(false);
          return;
        }

        if (data.user) {
          const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create_profile_on_signup`;
          await fetch(apiUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              user: data.user,
              user_metadata: data.user.user_metadata,
            }),
          });

          setError('Account created! Your college code: ' + generatedCode + '. You can now sign in with your email and password.');
          setIsSignUp(false);
          setFullName('');
          setDesignation('');
          setCollegeName('');
          setCollegeCode('');
          setEmail('');
          setPassword('');
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) {
          setError(signInError.message);
        } else {
          onLoginSuccess();
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden flex items-center justify-center px-4 py-8">
      <style>{`
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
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
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-slide-in-left {
          animation: slideInFromLeft 0.6s ease-out;
        }
        .animate-slide-in-up {
          animation: slideInUp 0.6s ease-out;
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-40 h-40 bg-slate-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-slate-600 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
      </div>

      <div className="relative w-full max-w-md">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors duration-300 mb-8 animate-fade-in"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Options
        </button>

        <div className="bg-white p-8 sm:p-10 rounded-2xl border-2 border-slate-200 shadow-2xl animate-slide-in-left">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-slate-800" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 h-12 leading-tight">
              {animatedText}
              <span className="animate-pulse">|</span>
            </h1>
            <p className="text-slate-600 text-sm sm:text-base animate-slide-in-up">
              {isSignUp ? 'Create your placement officer account' : 'Sign in to your account'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            {isSignUp && (
              <>
                <div className="relative">
                  <label className="block text-slate-700 text-sm font-medium mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-3 w-5 h-5 text-slate-500" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-all duration-300"
                      required={isSignUp}
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-slate-700 text-sm font-medium mb-2">Designation</label>
                  <div className="relative">
                    <Briefcase className="absolute left-4 top-3 w-5 h-5 text-slate-500" />
                    <input
                      type="text"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      placeholder="e.g., Placement Officer"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-all duration-300"
                      required={isSignUp}
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-slate-700 text-sm font-medium mb-2">College Name</label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-3 w-5 h-5 text-slate-500" />
                    <input
                      type="text"
                      value={collegeName}
                      onChange={(e) => setCollegeName(e.target.value)}
                      placeholder="Your College Name"
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-all duration-300"
                      required={isSignUp}
                    />
                  </div>
                </div>
              </>
            )}

            <div className="relative">
              <label className="block text-slate-700 text-sm font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3 w-5 h-5 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-all duration-300"
                  required
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-slate-700 text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3 w-5 h-5 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-all duration-300"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-slate-500 hover:text-slate-800 transition-colors duration-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className={`p-3 sm:p-4 rounded-lg text-sm transition-all duration-300 ${
                error.includes('created') || error.includes('college code')
                  ? 'bg-slate-100 border-2 border-slate-300 text-slate-800'
                  : 'bg-slate-200 border-2 border-slate-400 text-slate-900'
              }`}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 active:bg-slate-950 transition-all duration-300 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border border-slate-800"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  {isSignUp ? 'Creating Account...' : 'Signing In...'}
                </>
              ) : (
                isSignUp ? 'Create Account' : 'Sign In'
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t-2 border-slate-200">
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError('');
              }}
              className="w-full text-center text-slate-600 hover:text-slate-900 transition-colors duration-300 text-sm"
            >
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <span className="text-slate-900 font-semibold">{isSignUp ? 'Sign In' : 'Sign Up'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
