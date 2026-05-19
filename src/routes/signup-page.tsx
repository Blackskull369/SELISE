import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router';
import { useSignUp } from '@/features/auth/api/use-sign-up';
import { useSignInWithGoogle } from '@/features/auth/api/use-sign-in-with-google';
import { signUpSchema, type SignUpValues } from '@/features/auth/schemas/sign-up-schema';
import gmcBg from '@/assets/concept.png';

export const SignUpPage = () => {
  const navigate = useNavigate();
  const signUp = useSignUp();
  const signInWithGoogle = useSignInWithGoogle();

  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '' },
  });

  const onSubmit = (values: SignUpValues) => {
    signUp.mutate(values, {
      onSuccess: () => navigate('/'),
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
        .signup-card {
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
        .sign-up-btn {
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .sign-up-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(76,175,80,0.6) !important;
        }
        .sign-up-btn:active:not(:disabled) {
          transform: translateY(0px);
        }
        .google-btn {
          transition: background 0.2s, transform 0.15s;
        }
        .google-btn:hover:not(:disabled) {
          background: rgba(50,65,55,0.9) !important;
          transform: translateY(-1px);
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
          className="signup-card relative w-full max-w-sm rounded-3xl px-8 py-10"
          style={{
            background: 'rgba(15, 25, 20, 0.58)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.13)',
          }}
        >
          <div className="text-center mb-8">
            <h1
              className="gmc-title text-4xl font-bold mb-2"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              GMC-Directory
            </h1>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.52)' }}>
              Create your account
            </p>
          </div>

          <button
            type="button"
            disabled={signInWithGoogle.isPending}
            onClick={() => signInWithGoogle.mutate()}
            className="google-btn w-full flex items-center justify-center gap-3 py-3 rounded-xl text-sm font-medium mb-3 disabled:opacity-60"
            style={{
              background: 'rgba(28,40,34,0.78)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.9)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"/>
              <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/>
              <path fill="#FBBC05" d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"/>
              <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"/>
            </svg>
            {signInWithGoogle.isPending ? 'Redirecting...' : 'Continue with Google'}
          </button>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.18)' }} />
            <span className="text-sm" style={{ color: 'rgba(255,255,255,0.42)' }}>or</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.18)' }} />
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3" autoComplete="off">
            <div className="grid grid-cols-2 gap-3">
              <div
                className="glass-input rounded-xl px-4 py-3"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.11)',
                }}
              >
                <p className="text-xs font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.78)' }}>
                  First name
                </p>
                <input
                  type="text"
                  placeholder="John"
                  autoComplete="given-name"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-gray-600"
                  style={{ color: 'rgba(255,255,255,0.78)', caretColor: '#6fcf5a' }}
                  {...form.register('firstName')}
                />
                {form.formState.errors.firstName && (
                  <p className="text-xs mt-1" style={{ color: '#f87171' }}>
                    {form.formState.errors.firstName.message}
                  </p>
                )}
              </div>

              <div
                className="glass-input rounded-xl px-4 py-3"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.11)',
                }}
              >
                <p className="text-xs font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.78)' }}>
                  Last name
                </p>
                <input
                  type="text"
                  placeholder="Doe"
                  autoComplete="family-name"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-gray-600"
                  style={{ color: 'rgba(255,255,255,0.78)', caretColor: '#6fcf5a' }}
                  {...form.register('lastName')}
                />
                {form.formState.errors.lastName && (
                  <p className="text-xs mt-1" style={{ color: '#f87171' }}>
                    {form.formState.errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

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

            <div
              className="glass-input rounded-xl px-4 py-3"
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.11)',
              }}
            >
              <p className="text-xs font-semibold mb-1" style={{ color: 'rgba(255,255,255,0.78)' }}>
                Password
              </p>
              <input
                type="password"
                placeholder="Min. 8 characters"
                autoComplete="new-password"
                className="w-full bg-transparent text-sm outline-none placeholder:text-gray-600"
                style={{ color: 'rgba(255,255,255,0.78)', caretColor: '#6fcf5a' }}
                {...form.register('password')}
              />
              {form.formState.errors.password && (
                <p className="text-xs mt-1" style={{ color: '#f87171' }}>
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={signUp.isPending}
              className="sign-up-btn w-full py-3 rounded-xl text-base font-bold disabled:opacity-60 mt-2"
              style={{
                background: 'linear-gradient(135deg, #4caf50, #2e7d32)',
                color: '#fff',
                boxShadow: '0 4px 16px rgba(76,175,80,0.4)',
              }}
            >
              {signUp.isPending ? 'Creating account...' : 'Create Account'}
            </button>

            {signUp.isError && (
              <p className="text-xs text-center" style={{ color: '#f87171' }}>
                {signUp.error.message}
              </p>
            )}
            {signInWithGoogle.isError && (
              <p className="text-xs text-center" style={{ color: '#f87171' }}>
                {signInWithGoogle.error.message}
              </p>
            )}
          </form>

          <p className="text-sm text-center mt-6" style={{ color: 'rgba(255,255,255,0.52)' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold" style={{ color: '#6fcf5a' }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};