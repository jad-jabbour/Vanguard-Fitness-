
import React, { useState } from 'react';

interface LoginModalProps {
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-zinc-900 border border-white/10 w-full max-w-md p-8 sm:p-12 overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold italic mb-2">
            {isLogin ? 'Welcome Back' : 'Join the Vanguard'}
          </h2>
          <p className="text-gray-400 text-sm">
            {isLogin ? 'Log in to your member dashboard.' : 'Enter your details to get started.'}
          </p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Full Name</label>
              <input type="text" className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:border-gym-accent outline-none" placeholder="Joe Shmo" />
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Email Address</label>
            <input type="email" className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:border-gym-accent outline-none" placeholder="member@vanguard.com" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Password</label>
            <input type="password" className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:border-gym-accent outline-none" placeholder="••••••••" />
          </div>
          
          <button className="w-full bg-gym-accent text-black py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors">
            {isLogin ? 'Log In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-gray-400 hover:text-gym-accent transition-colors"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already a member? Log In"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
