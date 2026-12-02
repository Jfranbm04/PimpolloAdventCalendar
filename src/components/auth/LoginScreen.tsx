import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, HelpCircle, KeyRound, Sparkles } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import { HollyBranchSvg, WaxSealSvg } from '../illustrations/ChristmasMotifs';

interface LoginScreenProps {
  onLogin: (password: string) => Promise<boolean>;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!password.trim()) {
      setError('Escribe la contraseña para abrir tu calendario.');
      return;
    }

    setSubmitting(true);
    setError('');
    const ok = await onLogin(password);
    setSubmitting(false);

    if (!ok) {
      setError('Ups, esa no es. Si quieres, toca en "Recordar contraseña".');
    }
  };

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center px-5 py-10">
      <div className="paper-card relative w-full max-w-md overflow-hidden rounded-3xl border border-gold-400/50 p-7 text-forest-950 shadow-2xl sm:p-9">
        <HollyBranchSvg className="pointer-events-none -mt-3 -ml-3 h-12 w-28 opacity-90" />

        <div className="mt-1 flex flex-col items-center text-center">
          <WaxSealSvg className="float-slow h-16 w-16 drop-shadow-md" />

          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-burgundy-600/10 px-3 py-1 text-xs font-semibold tracking-wide text-burgundy-700 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            {APP_CONFIG.appName}
          </span>

          <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-forest-950 sm:text-4xl">
            ¡Hola, {APP_CONFIG.recipientName}!
          </h1>

          <p className="mt-2 max-w-xs text-sm leading-relaxed text-forest-800/85">
            Para demostrarte que estas navidades van a ser una época preciosa, te he preparado un calendario muy especial. Introduce la contraseña para entrar.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="advent-password"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-forest-800 uppercase"
            >
              Contraseña
            </label>
            <div className="relative flex items-center">
              <KeyRound className="pointer-events-none absolute left-3.5 h-4 w-4 text-forest-700/70" />
              <input
                id="advent-password"
                type={showPassword ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="••••••"
                className="w-full rounded-2xl border border-forest-700/20 bg-white/90 py-3.5 pr-11 pl-10 text-base font-medium text-forest-950 shadow-inner outline-none transition focus:border-burgundy-600 focus:ring-2 focus:ring-burgundy-600/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                className="absolute right-2.5 rounded-xl p-2 text-forest-700/75 transition hover:bg-forest-900/5 hover:text-forest-950"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-burgundy-600/10 px-3.5 py-2.5 text-xs font-medium text-burgundy-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer rounded-2xl bg-burgundy-600 px-5 py-3.5 text-sm font-semibold text-cream-50 shadow-lg shadow-burgundy-800/20 transition active:scale-[0.99] hover:bg-burgundy-500 disabled:opacity-60"
          >
            {submitting ? 'Abriendo sobres...' : 'Entrar al calendario'}
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-forest-700 underline decoration-gold-500/70 underline-offset-4 transition hover:text-burgundy-700"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            Recordar contraseña
          </button>

          {showHint && (
            <div className="mt-3 rounded-2xl border border-gold-400/50 bg-gold-300/20 px-4 py-3 text-xs font-medium text-forest-900">
              Pista: <span className="font-semibold text-burgundy-700">{APP_CONFIG.passwordHint}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
