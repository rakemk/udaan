
import React, { useState } from 'react';

interface AuthViewProps {
  onLogin: (user: { name: string; email: string; avatar: string }) => void;
}

const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoading(true);
    // Simulate Google OAuth popup/redirect
    setTimeout(() => {
      onLogin({
        name: 'Alex Johnson',
        email: 'alex.j@example.com',
        avatar: 'https://lh3.googleusercontent.com/a/ACg8ocL_U8eXh3B7z6p3Y4m8uM72Og1hX-l_0Z6flnRwuqVI1_JDfWDXZ6-cxPPvGuryb01IkSTWxOsKSzUk9Xbhur3-Tp6t1TpNZ3TmZ422ZrWrRGZXQaWXdRGmHCKTSlmPBGffCPHAmhN5JQ225tscnJQ6q2FqiIvZky9L0-gXDiKjsDTJVHjiniRaCTGyu1a-rmbqJPJLD462r1-QQoOJGvrs0t09d0CfY5KKhAqKCXAc8MD0owMzKMSCw'
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-blue/20 blur-[100px] rounded-full"></div>

      <div className="w-full max-w-md z-10 text-center">
        <div className="mb-8 flex flex-col items-center">
          <div className="size-20 bg-primary/20 rounded-3xl flex items-center justify-center border border-primary/30 mb-4 shadow-2xl shadow-primary/20">
            <span className="material-symbols-outlined text-primary text-5xl font-bold">flight_takeoff</span>
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-white mb-2">UDAAN</h1>
          <p className="text-slate-400 font-medium">Elevate your service discovery experience</p>
        </div>

        <div className="bg-card-dark/50 backdrop-blur-xl border border-border-dark p-8 rounded-3xl shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-6">Welcome Back</h2>
          
          <button 
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full bg-white text-slate-900 h-14 rounded-xl flex items-center justify-center gap-3 font-bold transition-all active:scale-95 hover:bg-slate-100 disabled:opacity-70 disabled:pointer-events-none"
          >
            {isLoading ? (
              <div className="size-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="size-6" alt="Google" />
                <span>Continue with Google</span>
              </>
            )}
          </button>

          <div className="mt-8 flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-border-dark"></div>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">or</span>
            <div className="h-[1px] flex-1 bg-border-dark"></div>
          </div>

          <button className="w-full mt-8 h-14 rounded-xl border border-border-dark text-white font-bold hover:bg-white/5 transition-colors">
            Use Mobile Number
          </button>
        </div>

        <p className="mt-12 text-slate-500 text-xs px-8 leading-relaxed">
          By continuing, you agree to Udaan's <span className="text-primary font-bold">Terms of Service</span> and <span className="text-primary font-bold">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default AuthView;
