import React, { useState } from 'react';
import { ALLOWED_USERS } from '../data';
import { User } from '../types';
import { Lock, User as UserIcon, Loader2, ArrowRight, KeyRound, Scissors } from 'lucide-react';
import { InstallButton } from './InstallButton';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [cpf, setCpf] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate network delay for effect
    setTimeout(() => {
      // 1. Sanitize Input (Remove non-digits)
      const cleanCpf = cpf.replace(/\D/g, '');

      // 2. Validate Format (Simple check for length)
      if (cleanCpf.length !== 11) {
        setError('CPF inválido. Digite 11 números.');
        setIsLoading(false);
        return;
      }

      // 3. Validate Password (Must match first 4 digits of CPF)
      const expectedPassword = cleanCpf.substring(0, 4);
      if (password !== expectedPassword) {
        setError('Senha incorreta. Digite os 4 primeiros dígitos do CPF.');
        setIsLoading(false);
        return;
      }

      // 4. Check credentials logic
      // Aceitar qualquer CPF válido.
      // Se estiver na lista, usa o nome cadastrado. Se não, cria usuário convidado.
      const existingUser = ALLOWED_USERS.find(u => u.cpf === cleanCpf);

      const userToLogin: User = existingUser || {
        cpf: cleanCpf,
        name: 'Costureira Convidada',
        active: true,
        plan: 'basic'
      };

      onLoginSuccess(userToLogin);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Botão de Instalar Flutuante */}
      <InstallButton variant="floating" />

      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-8 rounded-2xl shadow-2xl">
          
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brand-600 rounded-xl mx-auto flex items-center justify-center mb-6 shadow-lg shadow-brand-600/30 transform rotate-3">
              <Scissors className="text-white w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Atelier Kids</h1>
            <p className="text-zinc-400 mt-2 text-sm">Portal de Moldes e Aulas Exclusivas</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* CPF Field */}
            <div>
              <label htmlFor="cpf" className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2 ml-1">
                CPF (Somente Números)
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-zinc-500 group-focus-within:text-brand-500 transition-colors" />
                </div>
                <input
                  id="cpf"
                  type="text"
                  value={cpf}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(0, 11);
                    setCpf(val);
                    setError('');
                  }}
                  className="block w-full pl-10 pr-3 py-3 bg-black/50 border border-zinc-700 rounded-lg text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                  placeholder="000.000.000-00"
                  inputMode="numeric"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2 ml-1">
                Senha (4 primeiros dígitos do CPF)
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <KeyRound className="h-5 w-5 text-zinc-500 group-focus-within:text-brand-500 transition-colors" />
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                    setPassword(val);
                    setError('');
                  }}
                  className="block w-full pl-10 pr-3 py-3 bg-black/50 border border-zinc-700 rounded-lg text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                  placeholder="••••"
                  inputMode="numeric"
                  maxLength={4}
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium text-center animate-pulse">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || cpf.length < 11 || password.length < 4}
              className={`
                w-full flex items-center justify-center gap-2 py-3.5 px-4 border border-transparent rounded-lg text-sm font-bold text-white 
                transition-all duration-300 transform
                ${isLoading || cpf.length < 11 || password.length < 4
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                  : 'bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-900 hover:scale-[1.02]'}
              `}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5" />
                  <span>Verificando...</span>
                </>
              ) : (
                <>
                  <span>Acessar Atelier</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-[10px] text-zinc-600">
              Caso tenha esquecido sua senha, tente os 4 primeiros dígitos do CPF.
              <br />
              Dúvidas? <a href="#" className="text-brand-500 hover:underline">Fale com o suporte.</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};