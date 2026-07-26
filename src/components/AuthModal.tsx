import React, { useState } from 'react';
import { X, LogOut, ShieldCheck, CheckCircle2, User, Github } from 'lucide-react';
import { AuthUser, UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  authUser: AuthUser | null;
  onLogin: (provider: 'google' | 'apple' | 'github', userDetails: Partial<AuthUser>) => void;
  onLogout: () => void;
  userProfile: UserProfile;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  authUser,
  onLogin,
  onLogout,
  userProfile,
}) => {
  const [emailInput, setEmailInput] = useState(userProfile.email || '');
  const [nameInput, setNameInput] = useState(userProfile.name || '');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-[#0f172a] border border-gray-800 rounded-2xl p-6 shadow-2xl text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {authUser?.isAuthenticated ? (
          /* Authenticated State */
          <div className="text-center space-y-6 py-2">
            <div className="relative inline-block">
              <img
                src={authUser.avatar || userProfile.avatarUrl}
                alt={authUser.name}
                className="w-20 h-20 rounded-full object-cover mx-auto ring-4 ring-emerald-500/30"
              />
              <div className="absolute bottom-0 right-0 p-1 bg-emerald-500 rounded-full text-black">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">{authUser.name}</h3>
              <p className="text-xs text-emerald-400 font-mono mt-0.5">{authUser.email}</p>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest mt-2">
                Session Active via <span className="text-white font-bold">{authUser.provider.toUpperCase()}</span>
              </p>
            </div>

            <div className="bg-[#182234] p-4 rounded-xl text-left border border-gray-800 space-y-2 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Account ID:</span>
                <span className="font-mono text-gray-200">{authUser.id}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Data Storage:</span>
                <span className="text-emerald-400 font-semibold">GitHub / Local Vault</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Protection:</span>
                <span className="text-gray-200">256-bit AES Session Persistence</span>
              </div>
            </div>

            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out & Clear Session
            </button>
          </div>
        ) : (
          /* Login Form */
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mb-2">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-white">Sign In to NutriSnap</h3>
              <p className="text-xs text-gray-400">
                Sync your BMR metrics, daily food logs, and exercise favorites across devices.
              </p>
            </div>

            {/* Quick Profile Creation Inputs */}
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Alex Vance"
                  className="w-full px-3.5 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase mb-1">Email Address</label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="alex@nutrisnap.app"
                  className="w-full px-3.5 py-2.5 bg-[#182234] border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* SSO Provider Buttons */}
            <div className="space-y-2.5 pt-2">
              {/* Google Sign-In */}
              <button
                onClick={() => {
                  onLogin('google', {
                    name: nameInput || 'Alex Vance',
                    email: emailInput || 'alex.vance@gmail.com',
                    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                  });
                  onClose();
                }}
                className="w-full py-3 px-4 rounded-xl bg-white hover:bg-gray-100 text-gray-900 font-bold text-xs flex items-center justify-center gap-3 transition-colors shadow-md"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                Continue with Google
              </button>

              {/* Apple Sign-In */}
              <button
                onClick={() => {
                  onLogin('apple', {
                    name: nameInput || 'Alex Vance',
                    email: emailInput || 'alex.vance@icloud.com',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
                  });
                  onClose();
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#111927] hover:bg-gray-800 text-white font-bold text-xs border border-gray-700 flex items-center justify-center gap-3 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 170 170">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.16-1.9-14.49-6.07-3.23-2.66-7.09-7.23-11.58-13.72-6.26-8.99-11.28-18.89-15.06-29.69-3.78-10.8-5.67-21.2-5.67-31.18 0-14.88 3.82-27.24 11.47-37.08 7.65-9.84 17.38-14.84 29.19-15 4.8.12 10.15 1.28 16.05 3.49 5.9 2.21 9.92 3.35 12.06 3.42 1.83 0 5.98-1.2 12.45-3.6 6.47-2.4 12.04-3.5 16.71-3.3 12.3.62 22.25 4.84 29.85 12.67-10.87 6.56-16.18 15.63-15.93 27.21.25 9.07 3.73 16.65 10.45 22.74 6.72 6.09 14.83 9.42 24.33 10-2.42 7.02-5.59 14.28-9.51 21.78zM119.22 31.86c0-7.06 2.56-13.88 7.68-20.46 5.12-6.58 11.66-10.74 19.62-12.48.25 1.05.38 2.02.38 2.92 0 7.07-2.65 13.98-7.95 20.73-5.3 6.75-11.88 10.82-19.73 12.21-.12-.96-.25-1.93-.25-2.92z" />
                </svg>
                Continue with Apple ID
              </button>

              {/* GitHub OAuth Sync */}
              <button
                onClick={() => {
                  onLogin('github', {
                    name: nameInput || 'Alex Vance',
                    email: emailInput || 'alex@github.com',
                    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
                  });
                  onClose();
                }}
                className="w-full py-3 px-4 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-200 font-bold text-xs border border-gray-700 flex items-center justify-center gap-3 transition-colors"
              >
                <Github className="w-4 h-4 text-white" />
                Connect with GitHub Repo
              </button>
            </div>

            <p className="text-[10px] text-center text-gray-500 leading-relaxed">
              By signing in, you agree to local persistent profile storage & encrypted health metric backups.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
