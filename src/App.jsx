import { useEffect, useRef, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Today from './pages/Today/Today'
import Reports from './pages/Reports/Reports'
import Heatmap from './pages/Heatmap/Heatmap'
import { SHOWROOMS } from './pages/Reports/data/reportsData'

const DEMO_OTP = '482916'
const OTP_LENGTH = 6
const AUTHENTICATED_PATHS = ['/today', '/heatmap', '/reports', '/alerts', '/customers', '/settings']

const initialForm = {
  mobile: '',
  password: '',
}

const emptyOtp = () => Array(OTP_LENGTH).fill('')

function SignInPage({ onContinue }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const updateField = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [field]: '' }))
  }

  const validateForm = () => {
    const nextErrors = {}
    const mobile = form.mobile.replace(/\s/g, '')

    if (!/^\d{10}$/.test(mobile)) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number.'
    }

    if (!form.password) {
      nextErrors.password = 'Enter your password to continue.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm()

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      onContinue(form.mobile)
    }
  }

  return (
    <main className="portal-shell">
      <section className="signin-card" aria-labelledby="page-title">
        <header className="brand-header">
          <div className="brand-mark" aria-label="Khimji Jewellers logo placeholder">
            <span>K</span>
            <span>J</span>
          </div>
          <div className="brand-copy">
            <p className="eyebrow">KHIMJI JEWELLERS</p>
            <h1 id="page-title">Khimji Jewellers Analytics</h1>
            <p className="subtitle">Private showroom portal</p>
          </div>
        </header>

        <div className="card-divider" />

        <form className="signin-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="mobile">Mobile number</label>
            <div className={`input-shell ${errors.mobile ? 'has-error' : ''}`}>
              <span className="country-code" aria-hidden="true">
                +91
              </span>
              <span className="input-divider" aria-hidden="true" />
              <input
                id="mobile"
                name="mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="Enter mobile number"
                value={form.mobile}
                onChange={(event) =>
                  updateField(
                    'mobile',
                    event.target.value.replace(/[^0-9]/g, '').slice(0, 10),
                  )
                }
                aria-invalid={Boolean(errors.mobile)}
                aria-describedby={errors.mobile ? 'mobile-error' : undefined}
              />
            </div>
            {errors.mobile && (
              <p className="error-message" id="mobile-error">
                {errors.mobile}
              </p>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="password">Password</label>
            <div className={`input-shell ${errors.password ? 'has-error' : ''}`}>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter password"
                value={form.password}
                onChange={(event) => updateField('password', event.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'password-error' : undefined}
              />
            </div>
            {errors.password && (
              <p className="error-message" id="password-error">
                {errors.password}
              </p>
            )}
          </div>

          <button className="signin-button" type="submit">
            Sign in
            <span aria-hidden="true">→</span>
          </button>
        </form>

        <footer className="card-footer">
          <span className="footer-rule" aria-hidden="true" />
          <p>Access is restricted to authorised store owners and managers.</p>
        </footer>
      </section>
    </main>
  )
}

function OtpVerificationPage({ mobile, onBack, onVerified }) {
  const [otp, setOtp] = useState(emptyOtp)
  const [secondsLeft, setSecondsLeft] = useState(60)
  const [status, setStatus] = useState({ type: '', message: '' })
  const inputRefs = useRef([])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (secondsLeft === 0) {
      return undefined
    }

    const countdown = window.setInterval(() => {
      setSecondsLeft((currentSeconds) => Math.max(currentSeconds - 1, 0))
    }, 1000)

    return () => window.clearInterval(countdown)
  }, [secondsLeft])

  const focusInput = (index) => {
    if (index >= 0 && index < OTP_LENGTH) {
      inputRefs.current[index]?.focus()
    }
  }

  const updateOtp = (index, value) => {
    setOtp((currentOtp) => {
      const nextOtp = [...currentOtp]
      nextOtp[index] = value
      return nextOtp
    })
    setStatus({ type: '', message: '' })
  }

  const handleChange = (index, event) => {
    const value = event.target.value.replace(/\D/g, '')

    if (!value) {
      updateOtp(index, '')
      return
    }

    updateOtp(index, value.slice(-1))
    focusInput(index + 1)
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      event.preventDefault()
      updateOtp(index - 1, '')
      focusInput(index - 1)
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusInput(index - 1)
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusInput(index + 1)
    }
  }

  const handlePaste = (index, event) => {
    event.preventDefault()
    const pastedCode = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, OTP_LENGTH - index)

    if (!pastedCode) {
      return
    }

    setOtp((currentOtp) => {
      const nextOtp = [...currentOtp]
      pastedCode.split('').forEach((digit, offset) => {
        nextOtp[index + offset] = digit
      })
      return nextOtp
    })
    setStatus({ type: '', message: '' })
    focusInput(Math.min(index + pastedCode.length, OTP_LENGTH - 1))
  }

  const handleVerify = (event) => {
    event.preventDefault()
    const enteredOtp = otp.join('')

    if (enteredOtp.length !== OTP_LENGTH) {
      setStatus({ type: 'error', message: 'Enter all 6 digits to continue.' })
      return
    }

    if (enteredOtp === DEMO_OTP) {
      setStatus({ type: 'success', message: 'Demo code verified successfully.' })
      onVerified()
      return
    }

    setStatus({ type: 'error', message: 'That code is incorrect. Try again.' })
  }

  const handleResend = () => {
    if (secondsLeft > 0) {
      return
    }

    setOtp(emptyOtp())
    setSecondsLeft(60)
    setStatus({ type: 'success', message: 'A new demo code has been sent.' })
    focusInput(0)
  }

  const maskedMobile = mobile
    ? `${mobile.slice(0, 5)} ••${mobile.slice(-3)}`
    : '98610 ••180'

  return (
    <main className="portal-shell">
      <section className="otp-card" aria-labelledby="otp-title">
        <div className="otp-meta">
          <span className="step-badge">Step 2 of 2</span>
          <span className="sms-status">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4.1 4.4h11.8c.6 0 1.1.5 1.1 1.1v7c0 .6-.5 1.1-1.1 1.1H9.5l-3.1 2.2v-2.2H4.1c-.6 0-1.1-.5-1.1-1.1v-7c0-.6.5-1.1 1.1-1.1Z" />
              <path d="m5.9 7.6 4.1 3 4.1-3" />
            </svg>
            SMS sent
          </span>
        </div>

        <div className="otp-heading">
          <p className="otp-eyebrow">SECURE ACCESS</p>
          <h1 id="otp-title">Enter 6-digit code</h1>
          <p>Sent to +91 {maskedMobile}</p>
        </div>

        <form className="otp-form" onSubmit={handleVerify}>
          <div className="otp-inputs" aria-label="Six digit verification code">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element
                }}
                className={status.type === 'error' ? 'otp-input has-error' : 'otp-input'}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                autoComplete={index === 0 ? 'one-time-code' : 'off'}
                aria-label={`Digit ${index + 1}`}
                value={digit}
                onChange={(event) => handleChange(index, event)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                onPaste={(event) => handlePaste(index, event)}
              />
            ))}
          </div>

          <div className="otp-resend-row">
            <p>
              {secondsLeft > 0
                ? `Resend code in 00:${String(secondsLeft).padStart(2, '0')}`
                : 'Didn’t receive the code?'}
            </p>
            <button
              className="resend-button"
              type="button"
              onClick={handleResend}
              disabled={secondsLeft > 0}
            >
              Resend code
            </button>
          </div>

          <button className="verify-button" type="submit">
            Verify and open dashboard
            <span aria-hidden="true">→</span>
          </button>

          <p className={`otp-status ${status.type}`} aria-live="polite">
            {status.message}
          </p>

          <p className="demo-note">
            Demo mode · use <strong>{DEMO_OTP}</strong>
          </p>
        </form>

        <button className="back-link" type="button" onClick={onBack}>
          <span aria-hidden="true">←</span> Back to sign in
        </button>

        <footer className="otp-footer">
          <span className="footer-rule" aria-hidden="true" />
          <p>Code expires after 5 minutes.</p>
          <span className="footer-rule" aria-hidden="true" />
        </footer>
      </section>
    </main>
  )
}

function App() {
  const [authPage, setAuthPage] = useState('signin')
  const [mobile, setMobile] = useState('')
  const [selectedShowroom, setSelectedShowroom] = useState(SHOWROOMS[0])
  const [pathname, setPathname] = useState(
    () => window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/',
  )

  const navigateTo = (path) => {
    const nextPath = path.toLowerCase().replace(/\/+$/, '') || '/'

    if (!AUTHENTICATED_PATHS.includes(nextPath)) {
      return
    }

    window.history.pushState({}, '', nextPath)
    setPathname(nextPath)
  }

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/'
      setPathname(nextPath)
      setAuthPage(AUTHENTICATED_PATHS.includes(nextPath) ? 'app' : 'signin')
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  if (authPage === 'app') {
    const navLabels = {
      '/today': 'Today',
      '/alerts': 'Alerts',
      '/heatmap': 'Heatmap',
      '/reports': 'Reports',
      '/customers': 'Customers',
      '/settings': 'Settings',
    }
    const activeNav = navLabels[pathname] ?? 'Today'

    return (
      <div className="app-shell">
        <Sidebar activeNav={activeNav} onNavigate={navigateTo} />
        <div className="main-wrapper">
          <Header
            title={activeNav}
            selectedShowroom={selectedShowroom}
            onSelectShowroom={setSelectedShowroom}
            onLogout={() => {
              setAuthPage('signin')
              setMobile('')
              window.history.pushState({}, '', '/')
              setPathname('/')
            }}
          />
          {pathname === '/reports' && <Reports selectedShowroom={selectedShowroom} />}
          {pathname === '/heatmap' && <Heatmap />}
          {pathname === '/today' && <Today />}
          {['/alerts', '/customers', '/settings'].includes(pathname) && (
            <main className="placeholder-page">
              <h2>{activeNav}</h2>
              <p>This section is ready for its dashboard implementation.</p>
            </main>
          )}
        </div>
      </div>
    )
  }

  if (authPage === 'otp') {
    return (
      <OtpVerificationPage
        mobile={mobile}
        onBack={() => setAuthPage('signin')}
        onVerified={() => {
          setAuthPage('app')
          navigateTo('/today')
        }}
      />
    )
  }

  return (
    <SignInPage
      onContinue={(submittedMobile) => {
        setMobile(submittedMobile)
        setAuthPage('otp')
      }}
    />
  )
}

export default App
