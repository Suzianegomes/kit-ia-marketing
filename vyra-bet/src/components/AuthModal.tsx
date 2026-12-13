import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Mail, Lock, User, IdCard, Calendar, Eye, EyeOff, Loader2 } from 'lucide-react'
import Modal from './Modal'
import Logo from './Logo'
import { useApp, type AuthMode } from '../context/AppContext'
import { ageFrom, isValidCPF, maskCPF } from '../utils/format'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const DEMO_BALANCE = 1250

type Errors = Record<string, string>

/** Modal "Entrar" / "Cadastre-se" com validação. O login é fictício. */
export default function AuthModal() {
  const { authMode, openAuth, closeAuth } = useApp()
  return (
    <Modal open={authMode !== null} onClose={closeAuth} labelledBy="auth-title">
      {authMode && <AuthForm key={authMode} mode={authMode} onSwitch={openAuth} />}
    </Modal>
  )
}

function AuthForm({ mode, onSwitch }: { mode: AuthMode; onSwitch: (m: AuthMode) => void }) {
  const { login, notify } = useApp()
  const [form, setForm] = useState({ name: '', cpf: '', email: '', birth: '', password: '', terms: false })
  const [errors, setErrors] = useState<Errors>({})
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const isRegister = mode === 'register'

  useEffect(() => setErrors({}), [mode])

  const set = (field: keyof typeof form, value: string | boolean) => {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validate = (): Errors => {
    const e: Errors = {}
    if (isRegister) {
      if (form.name.trim().split(/\s+/).length < 2) e.name = 'Informe nome e sobrenome.'
      if (!isValidCPF(form.cpf)) e.cpf = 'CPF inválido.'
      if (!form.birth) e.birth = 'Informe sua data de nascimento.'
      else if (ageFrom(form.birth) < 18) e.birth = 'Você precisa ter 18 anos ou mais.'
      if (!form.terms) e.terms = 'É preciso confirmar a idade e aceitar os termos.'
    }
    if (!EMAIL_RE.test(form.email)) e.email = 'E-mail inválido.'
    if (form.password.length < 6) e.password = 'A senha precisa ter pelo menos 6 caracteres.'
    return e
  }

  const submit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.values(e).some(Boolean)) return
    setLoading(true)
    // Simula a chamada ao servidor
    window.setTimeout(() => {
      const name = isRegister ? form.name.trim().split(/\s+/)[0] : form.email.split('@')[0]
      login({ name, email: form.email, balance: DEMO_BALANCE })
      notify(isRegister ? `Conta criada! Bem-vindo(a), ${name}.` : `Bem-vindo(a) de volta, ${name}!`)
      setLoading(false)
    }, 700)
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col items-center gap-3 pb-1">
        <Logo />
        <h2 id="auth-title" className="font-display text-xl font-bold">
          {isRegister ? 'Crie sua conta' : 'Entrar na sua conta'}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-1 rounded-xl bg-bg p-1" role="tablist">
        {(['login', 'register'] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => onSwitch(m)}
            className={`rounded-lg py-2 text-sm font-bold transition ${mode === m ? 'bg-panel text-white shadow' : 'text-faint hover:text-text'}`}
          >
            {m === 'login' ? 'Entrar' : 'Cadastre-se'}
          </button>
        ))}
      </div>

      {isRegister && (
        <>
          <Field icon={<User />} error={errors.name}>
            <input className="input pl-11" placeholder="Nome completo" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} />
          </Field>
          <Field icon={<IdCard />} error={errors.cpf}>
            <input
              className="input pl-11"
              placeholder="CPF (000.000.000-00)"
              inputMode="numeric"
              value={form.cpf}
              onChange={(e) => set('cpf', maskCPF(e.target.value))}
            />
          </Field>
        </>
      )}

      <Field icon={<Mail />} error={errors.email}>
        <input className="input pl-11" type="email" placeholder="E-mail" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} />
      </Field>

      {isRegister && (
        <Field icon={<Calendar />} error={errors.birth} label="Data de nascimento">
          <input className="input pl-11 [color-scheme:dark]" type="date" value={form.birth} onChange={(e) => set('birth', e.target.value)} max={new Date().toISOString().slice(0, 10)} />
        </Field>
      )}

      <Field icon={<Lock />} error={errors.password}>
        <input
          className="input pl-11 pr-11"
          type={showPass ? 'text' : 'password'}
          placeholder="Senha"
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          value={form.password}
          onChange={(e) => set('password', e.target.value)}
        />
        <button
          type="button"
          onClick={() => setShowPass((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-faint hover:text-text"
          aria-label={showPass ? 'Ocultar senha' : 'Mostrar senha'}
        >
          {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </Field>

      {isRegister ? (
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
            <input type="checkbox" checked={form.terms} onChange={(e) => set('terms', e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-magenta" />
            <span>
              Tenho mais de 18 anos e aceito os <span className="text-gold underline underline-offset-2">termos</span>
            </span>
          </label>
          {errors.terms && <p className="mt-1 text-xs text-magenta">{errors.terms}</p>}
        </div>
      ) : (
        <button type="button" onClick={() => notify('Enviamos um link de recuperação (protótipo).', 'info')} className="-mt-2 self-end text-xs text-muted hover:text-gold">
          Esqueci minha senha
        </button>
      )}

      <button type="submit" disabled={loading} className={`${isRegister ? 'btn-magenta' : 'btn-gold'} w-full py-3 text-base`}>
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {isRegister ? 'Criar conta' : 'Entrar'}
      </button>

      <p className="text-center text-sm text-muted">
        {isRegister ? 'Já tem conta? ' : 'Ainda não tem conta? '}
        <button type="button" onClick={() => onSwitch(isRegister ? 'login' : 'register')} className="font-semibold text-gold hover:underline">
          {isRegister ? 'Entrar' : 'Cadastre-se'}
        </button>
      </p>
    </form>
  )
}

function Field({ icon, error, label, children }: { icon: ReactNode; error?: string; label?: string; children: ReactNode }) {
  return (
    <div>
      {label && <span className="mb-1 block text-xs font-semibold text-muted">{label}</span>}
      <div className="relative [&>span>svg]:h-4 [&>span>svg]:w-4">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint">{icon}</span>
        {children}
      </div>
      {error && <p className="mt-1 animate-fade-in text-xs text-magenta">{error}</p>}
    </div>
  )
}
