import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router';
import { z } from 'zod';
import { useForgotPassword } from '@/features/auth/api/use-forgot-password';
import gmcBg from '@/assets/concept.png';

const forgotSchema = z.object({
  email: z.string().email('Invalid email'),
});

type ForgotValues = z.infer<typeof forgotSchema>;

export const ForgotPasswordPage = () => {
  const [sent, setSent] = useState(false);
  const forgotPassword = useForgotPassword();

  const form = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (values: ForgotValues) => {
    forgotPassword.mutate(values.email, {
      onSuccess: () => setSent(true),
    });
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(111,207,90,0.15), 0 8px 32px rgba(0,0,0,0.4); }
          50% { box-shadow: 0 0 40px rgba(111,207,90,0.3), 0 8px 32px rgba(0,0,0,0.4); }
        }
        .forgot-card {
          animation: fadeInUp 0.7s cubic-bezier(0.22,1,0.36,1) both, pulse-glow 3s ease-in-out infinite;
        }
        .gmc-title {
          background: linear-gradient(90deg, #4caf50, #a8e063, #6fcf5a, #4caf50);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
        }
        .glass-input {
          transition: border 0.2s, background 0.2s;
        }
        .glass-input:focus-within {
          border: 1px solid rgba(111,207,90,0.55) !important;
          background: rgba(255,255,255,0.13) !important;
        }
        .submit-btn {
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(76,175,80,0.6) !important;
        }
        .submit-btn:active:not(:disabled) {
          transform: translateY(0px);
        }
      `}</style>

      <div
        className="min-h-screen flex items-center justify-center px-4 relative"
        style={{
          backgroundImage: `url(${gmcBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(5,15,10,0.45) 0%, rgba(5,15,10,0.75) 100%)',
          }}
        />

        <div
          className="forgot-card relative w-full max-w-sm rounded-3xl px-8 py-10"
          style={{
            background: 'rgba(15, 25, 20, 0.58)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.13)',
          }}
        >
          {sent ? (
            /* Success state */
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'rgba(76,175,80,0.2)', border: '1px solid rgba(76,175,80,0.4)' }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke="#6fcf5a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: '#6fcf5a', fontFamily: 'Georgia, serif' }}>
                Check your email
              </h2>
              <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.55)' }}>
                We sent a password reset link to{' '}
                <span style={{ color: 'rgba(255,255,255,0.85)' }}>{form.getValues('email')}</span>.
                Check your inbox and follow the link.
              </p>
              <Link
                to="/login"
                className="submit-btn block w-full py-3 rounded-xl text-base font-bold text-center"
                style={{
                  background: 'linear-gradient(135deg, #4caf50, #2e7d32)',
                  color: '#fff',
                  boxShadow: '0 4px 16px rgba(76,175,80,0.4)',
                }}
              >
                Back to Sign In
              </Link>
            </div>
          ) : (
            /* Form state */
            <>
              <div className="text-center mb-8">
                <h1
                  className="gmc-title text-4xl font-bold mb-2"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  GMC-Directory
                </h1>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.52)' }}>
                  Reset your password
                </p>
              </div>

              <p className="text-sm text-center mb-6" style={{ color: 'rgba(255,255,255,0.55)' }}>
                Enter your email and we&apos;ll send you a reset link.
              </p>

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" autoComplete="off">
                <div
                  className="glass-input rounded-xl px-4 py-3"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.11)',
                  }}
                >
                  <p className="text-xs font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.78)' }}>
                    Email
                  </p>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-gray-600"
                    style={{ color: 'rgba(255,255,255,0.78)', caretColor: '#6fcf5a' }}
                    {...form.register('email')}
                  />
                  {form.formState.errors.email && (
                    <p className="text-xs mt-1" style={{ color: '#f87171' }}>
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={forgotPassword.isPending}
                  className="submit-btn w-full py-3 rounded-xl text-base font-bold disabled:opacity-60"
                  style={{
                    background: 'linear-gradient(135deg, #4caf50, #2e7d32)',
                    color: '#fff',
                    boxShadow: '0 4px 16px rgba(76,175,80,0.4)',
                  }}
                >
                  {forgotPassword.isPending ? 'Sending...' : 'Send Reset Link'}
                </button>

                {forgotPassword.isError && (
                  <p className="text-xs text-center" style={{ color: '#f87171' }}>
                    {forgotPassword.error.message}
                  </p>
                )}
              </form>

              <p className="text-sm text-center mt-6" style={{ color: 'rgba(255,255,255,0.52)' }}>
                <Link to="/login" className="font-semibold" style={{ color: '#6fcf5a' }}>
                  Back to Sign In
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
};