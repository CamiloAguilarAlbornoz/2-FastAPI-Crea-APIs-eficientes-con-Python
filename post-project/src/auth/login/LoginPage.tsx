import { useRef, useState, type SubmitEvent } from "react";
import { Mail, Lock, Eye, EyeOff, LogIn, X } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useAuthStore } from "../store/auth.store";

export const LoginPage = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [isPosting, setIsPosting] = useState<boolean>()

  const navigate = useNavigate();
  const inputEmailRef = useRef<HTMLInputElement>(null)
  const inputPasswordRef = useRef<HTMLInputElement>(null)

  const {login} = useAuthStore()

  const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsPosting(true)

    const formData = new FormData(e.currentTarget) // tiene todos los campos que tengan name
    const username = formData.get('username') as string
    const password = formData.get('password') as string

    const hasSucess = await login(username, password)
    if (hasSucess) {
      navigate('/')
      return
    }
    navigate('/')
    toast.error(`Correo y/o contraseña no validos`)
    setIsPosting(false)
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -righconst data = await loginAction(email, password)t-40 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-160 h-160 rounded-full bg-blue-600/5 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Tarjeta de inicio de sesión */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-8 sm:p-10">
          {/* Encabezado */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-14 h-14 rounded-xl bg-linear-to-br from-sky-400 to-emerald-500 flex items-center justify-center shadow-lg mb-5">
              <LogIn className="w-7 h-7 text-white" strokeWidth={2.2} />
            </div>
            <h1 className="text-2xl font-semibold text-white tracking-tight">
              Bienvenido de nuevo
            </h1>
            <p className="text-slate-400 text-sm mt-2">
              Inicia sesión para continuar en tu cuenta
            </p>
          </div>

          {/* Formulario */}
          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Campo Email */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300"
              >
                Correo electrónico
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 group-focus-within:text-sky-400 transition-colors">
                  <Mail className="w-5 h-5" />
                </span>
                <input
                  id="email"
                  type="email"
                  name="username"
                  autoComplete="email"
                  placeholder="tu@correo.com"
                  ref={inputEmailRef}
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400/50 transition-all"
                />
              </div>
            </div>

            {/* Campo Contraseña */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-300"
              >
                Contraseña
              </label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 group-focus-within:text-sky-400 transition-colors">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  ref={inputPasswordRef}
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl py-3 pl-11 pr-12 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400/60 focus:border-sky-400/50 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-500 hover:text-sky-400 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Seleccionable mostrar contraseña */}
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                role="switch"
                aria-checked={showPassword}
                onClick={() => setShowPassword((s) => !s)}
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400/60 ${
                  showPassword ? "bg-sky-500" : "bg-slate-700"
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    showPassword ? "translate-x-4.5" : "translate-x-1"
                  }`}
                />
              </button>
              <span className="text-sm text-slate-300 select-none">
                Mostrar contraseña
              </span>
            </div>

            {/* Botones */}
            <div className="flex gap-3 pt-3">
              <button
                onClick={() => navigate('/')}
                type="button"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 px-4 text-sm font-medium text-slate-200 hover:bg-white/10 hover:border-white/25 active:scale-[0.98] transition-all"
              >
                <X className="w-4 h-4" />
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isPosting}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-sky-500 to-emerald-500 py-3 px-4 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <LogIn className="w-4 h-4" />
                Iniciar sesión
              </button>
            </div>
          </form>

          {/* Pie */}
          <p className="text-center text-xs text-slate-500 mt-7">
            ¿No tienes una cuenta?{" "}
            <span className="text-sky-400 hover:text-sky-300 cursor-pointer transition-colors">
              Regístrate aquí
              </span>
          </p>
        </div>
      </div>
    </div>
  );
}