import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { CadenceLogo } from './CadenceLogo';

interface AuthModalProps {
  open: boolean;
  mode: 'login' | 'signup';
  selectedPlan?: string;
  initialEmail?: string;
  onClose: () => void;
  onSwitchMode: (mode: 'login' | 'signup') => void;
}

export function AuthModal({
  open,
  mode,
  selectedPlan,
  initialEmail = '',
  onClose,
  onSwitchMode,
}: AuthModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [workspaceName, setWorkspaceName] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setEmail(initialEmail);
    setError('');
    setSubmitted(false);
  }, [open, mode, initialEmail]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter a valid email address to continue.');
      return;
    }
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your name so we can set up your profile.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#151517]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] rounded-[24px] bg-white p-7 sm:p-8 shadow-2xl border border-black/[0.08] animate-modal relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full hover:bg-black/[0.06] inline-flex items-center justify-center text-[#57575e] hover:text-[#151517] transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <CadenceLogo size={20} />

        {submitted ? (
          <div className="mt-6">
            <span className="w-11 h-11 rounded-full bg-[#EEFF7A] inline-flex items-center justify-center mb-4">
              <Check className="w-5 h-5 text-[#151517]" />
            </span>
            <h3
              id="auth-modal-title"
              className="text-[22px] font-bold tracking-[-0.025em] text-[#151517]"
            >
              {mode === 'signup' ? 'Your workspace is ready' : 'Magic link sent'}
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#57575e]">
              {mode === 'signup'
                ? `Welcome${name ? `, ${name.trim()}` : ''}! We prepared a demo preview for ${workspaceName.trim() || 'your studio'}${selectedPlan ? ` on the ${selectedPlan} plan` : ''}.`
                : `We sent a sign-in link to ${email.trim()}. Check your inbox to open your timeline.`}
            </p>
            <p className="mt-3 text-[12px] text-[#787880]">
              Frontend preview mode — no email was actually sent.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-full bg-[#151517] text-white py-3 text-[14px] font-medium hover:bg-[#2a2a2e]"
            >
              Return to Cadence
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6">
            <h3
              id="auth-modal-title"
              className="text-[24px] font-bold tracking-[-0.03em] text-[#151517]"
            >
              {mode === 'signup' ? 'Create your workspace' : 'Welcome back'}
            </h3>
            <p className="mt-1.5 text-[14px] text-[#57575e]">
              {mode === 'signup'
                ? selectedPlan
                  ? `Starting on the ${selectedPlan} plan · Free to explore`
                  : 'Organize every file, note, and to-do in a calendar.'
                : 'Sign in with your work email to open your timelines.'}
            </p>

            <div className="mt-5 space-y-3.5">
              {mode === 'signup' && (
                <div>
                  <label htmlFor="auth-name" className="block text-[12px] font-medium text-[#3a3a40] mb-1">
                    Full name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Maya Patel"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#151517]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-[12px] font-medium text-[#3a3a40] mb-1">
                  Work email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#151517]"
                />
              </div>

              {mode === 'signup' && (
                <div>
                  <label htmlFor="auth-workspace" className="block text-[12px] font-medium text-[#3a3a40] mb-1">
                    Team or studio name (optional)
                  </label>
                  <input
                    id="auth-workspace"
                    type="text"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    placeholder="Koma Studio"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#151517]"
                  />
                </div>
              )}
            </div>

            {error && (
              <p className="mt-3 text-[12.5px] font-medium text-[#9a3412]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#151517] text-white py-3 text-[14px] font-medium hover:bg-[#2a2a2e] transition-colors"
            >
              {mode === 'signup' ? 'Start Free' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="mt-5 text-center text-[13px] text-[#57575e]">
              {mode === 'signup' ? 'Already have a workspace?' : 'New to Cadence?'}{' '}
              <button
                type="button"
                onClick={() => onSwitchMode(mode === 'signup' ? 'login' : 'signup')}
                className="font-semibold text-[#151517] underline underline-offset-2"
              >
                {mode === 'signup' ? 'Log In' : 'Sign Up'}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
