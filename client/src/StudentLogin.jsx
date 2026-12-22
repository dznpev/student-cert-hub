import { getStudentAccountStatus } from './studentAccountStatuses.js'
import { useEffect, useRef, useState } from 'react'
import hutechCampus from './assets/hutech-campus.jpg'
import hutechLogo from './assets/hutech-logo.png'
import hutechMark from './assets/hutech-mark.png'
import { demoManagementAccounts } from './demoManagementAccounts.js'
import { demoStudentActivation } from './demoStudentActivation.js'
import StudentPasswordReset from './StudentPasswordReset.jsx'
import ThemeToggleButton from './components/ThemeToggleButton.jsx'

import { demoPassword } from './demoPassword.js'

const accountTypes = [
  { id: 'student', label: 'Sinh viên' },
  { id: 'management', label: 'Quản trị' },
]

const viewTitles = {
  login: 'Đăng nhập',
  activation: 'Kích hoạt tài khoản',
  reset: 'Quên mật khẩu',
}

export default function StudentLogin({ students, studentPasswords, onSignIn, onManagementSignIn, onActivateDemoStudent, onVerifyDemoActivation, onRequestReset, onResetPassword, onPreview, adminPreviewAvailable }) {
  const [view, setView] = useState('login')
  const [accountType, setAccountType] = useState('student')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [activationCode, setActivationCode] = useState('')
  const [activationVerified, setActivationVerified] = useState(false)
  const [initialPassword, setInitialPassword] = useState('')
  const [initialPasswordConfirmation, setInitialPasswordConfirmation] = useState('')
  const submitRef = useRef(null)
  const identifierRef = useRef(null)
  const activationIdentifierRef = useRef(null)
  const activationPasswordRef = useRef(null)
  const errorRef = useRef(null)
  const isManagement = accountType === 'management'
  const demoStudents = students.filter((student) => student.userId?.startsWith('demo-') && getStudentAccountStatus(student) === 'active')
  const demoPendingStudent = students.find((student) => getStudentAccountStatus(student) === 'pending')
  const identifierLabel = isManagement ? 'Tên đăng nhập' : 'MSSV'
  const description = view === 'reset'
    ? 'Nhập MSSV để nhận mã đặt lại mật khẩu.'
    : view === 'activation'
      ? (activationVerified ? 'Đặt mật khẩu cho tài khoản sau khi xác minh mã.' : 'Nhập MSSV và mã kích hoạt do quản trị viên cấp.')
      : isManagement
        ? 'Dùng tài khoản quản trị được cấp để tiếp tục.'
        : 'Dùng MSSV và mật khẩu được cấp.'

  // Focus follows the view change, but only where a fine pointer is present:
  // auto-focusing on a phone would open the keyboard over the brand band.
  useEffect(() => {
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false
    if (!finePointer) return
    if (view === 'login') identifierRef.current?.focus()
    else if (view === 'activation') {
      (activationVerified ? activationPasswordRef.current : activationIdentifierRef.current)?.focus()
    }
  }, [view, activationVerified])

  // A failed submit moves focus to the message, so the reason is announced
  // before the reader reaches the button again.
  useEffect(() => {
    if (error) errorRef.current?.focus()
  }, [error])

  function clearMessages() {
    setError('')
    setNotice('')
  }

  function chooseAccountType(type) {
    setAccountType(type)
    setIdentifier('')
    setPassword('')
    setShowPassword(false)
    clearMessages()
  }

  function startActivation() {
    setView('activation')
    setActivationCode('')
    setActivationVerified(false)
    setInitialPassword('')
    setInitialPasswordConfirmation('')
    setPassword('')
    clearMessages()
  }

  function startPasswordReset() {
    setView('reset')
    setPassword('')
    clearMessages()
  }

  function backToLogin() {
    setView('login')
    setShowPassword(false)
    setActivationCode('')
    setActivationVerified(false)
    setInitialPassword('')
    setInitialPasswordConfirmation('')
    clearMessages()
  }

  function submitLogin(event) {
    event.preventDefault()
    const code = identifier.trim()
    if (!code || !password) {
      setError(isManagement ? 'Nhập tên đăng nhập và mật khẩu.' : 'Nhập MSSV và mật khẩu.')
      return
    }
    if (isManagement) {
      const role = Object.keys(demoManagementAccounts)
        .find((key) => demoManagementAccounts[key].username.toLowerCase() === code.toLowerCase())
      if (!role) {
        setError('Tên đăng nhập hoặc mật khẩu không đúng. Kiểm tra lại và thử lại.')
        return
      }
      setError(onManagementSignIn(role, code, password))
      return
    }
    const student = students.find((item) => item.studentCode === code)
    if (student && getStudentAccountStatus(student) === 'pending') {
      setError('Tài khoản đang chờ kích hoạt. Dùng mã kích hoạt được cấp để đặt mật khẩu trước khi đăng nhập.')
      return
    }
    if (!student?.userId || password !== (studentPasswords[student.studentId] ?? demoPassword)) {
      setError('MSSV hoặc mật khẩu không đúng. Kiểm tra lại và thử lại.')
      return
    }
    if (student.accountDisabled) {
      setError('Tài khoản đang bị vô hiệu hóa. Liên hệ quản trị viên để mở lại.')
      return
    }
    onSignIn(String(student.studentId))
  }

  function submitActivation(event) {
    event.preventDefault()
    const code = identifier.trim()
    if (!code || !activationCode.trim()) {
      setError('Nhập MSSV và mã kích hoạt.')
      return
    }
    if (!activationVerified) {
      const result = onVerifyDemoActivation(code, activationCode.trim())
      setError(result.error)
      if (!result.error) setActivationVerified(true)
      return
    }
    if (initialPassword !== initialPasswordConfirmation) {
      setError('Mật khẩu nhập lại chưa khớp.')
      return
    }
    const result = onActivateDemoStudent(code, activationCode.trim(), initialPassword)
    if (result.error) {
      setError(result.error)
      return
    }
    const activatedCode = code
    backToLogin()
    setIdentifier(activatedCode)
    setNotice('Đã kích hoạt tài khoản. Đăng nhập bằng mật khẩu bạn vừa đặt.')
  }

  function fillDemoStudent(student) {
    setView('login')
    setAccountType('student')
    setIdentifier(student.studentCode)
    setPassword(demoPassword)
    setShowPassword(false)
    clearMessages()
    submitRef.current?.focus()
  }

  function fillDemoManagement(role) {
    setView('login')
    setAccountType('management')
    setIdentifier(demoManagementAccounts[role].username)
    setPassword(demoPassword)
    setShowPassword(false)
    clearMessages()
    submitRef.current?.focus()
  }

  function fillDemoActivation(student) {
    setView('activation')
    setAccountType('student')
    setIdentifier(student.studentCode)
    setActivationCode(demoStudentActivation.activationCode)
    setActivationVerified(false)
    setInitialPassword('')
    setInitialPasswordConfirmation('')
    clearMessages()
  }

  return (
    <main className="portal-auth-screen portal-auth-screen--split">
      {/* §6.10: the reset form is a view of this same screen and renders the
          toggle itself, so exactly one toggle is on screen at a time. */}
      {view !== 'reset' && <ThemeToggleButton />}
      <aside className="portal-auth-brand" aria-labelledby="auth-brand-title">
        <picture className="portal-auth-brand__logo">
          <source media="(max-width: 767.98px)" srcSet={hutechMark} width="180" height="180" />
          <img src={hutechLogo} alt="HUTECH – Đại học Công nghệ TP.HCM" width="927" height="234" fetchPriority="high" />
        </picture>
        <div className="portal-auth-brand__intro">
          <p id="auth-brand-title" className="portal-auth-brand__headline">Cổng chứng&nbsp;nhận sinh viên</p>
          <p className="portal-auth-brand__note">Theo dõi hoạt động đã tham gia, xem chứng nhận được cấp và xác minh chứng nhận trực tuyến.</p>
        </div>
        <figure className="portal-auth-brand__campus">
          <img src={hutechCampus} alt="Dãy cờ nhiều màu trước tòa nhà HUTECH" width="720" height="539" loading="lazy" />
          <figcaption>Một góc sân trường HUTECH</figcaption>
        </figure>
      </aside>

      <div className="portal-auth-pane">
        <section className="portal-auth-card" aria-labelledby="auth-title">
          <header className="portal-auth-header portal-auth-header--start">
            <h1 id="auth-title" className="portal-auth-title">{viewTitles[view]}</h1>
            <p className="portal-auth-description">{description}</p>
          </header>

          {notice && <p className="portal-auth-alert alert alert-success" role="status">{notice}</p>}

          {view === 'login' && (
            <>
              <fieldset className="portal-auth-fieldset">
                <legend className="visually-hidden">Loại tài khoản</legend>
                <div className="portal-auth-tabs">
                  {accountTypes.map((type) => (
                    <label key={type.id} className="portal-auth-tab">
                      <input type="radio" name="account-type" value={type.id}
                        checked={accountType === type.id} onChange={() => chooseAccountType(type.id)} />
                      <span>{type.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <form onSubmit={submitLogin} noValidate>
                <div className="portal-auth-field">
                  <label htmlFor="login-identifier" className="form-label">{identifierLabel}</label>
                  <input id="login-identifier" ref={identifierRef} name="username" className="form-control" type="text"
                    inputMode={isManagement ? 'text' : 'numeric'} autoComplete="username" spellCheck="false"
                    value={identifier}
                    onChange={(event) => { setIdentifier(event.target.value); setError('') }} />
                </div>
                <div className="portal-auth-field">
                  <label htmlFor="login-password" className="form-label">Mật khẩu</label>
                  <div className="portal-auth-password">
                    <input id="login-password" name="password" className="form-control" type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password" value={password}
                      onChange={(event) => { setPassword(event.target.value); setError('') }} />
                    <button type="button" className="portal-auth-password__toggle"
                      aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} aria-pressed={showPassword}
                      onClick={() => setShowPassword((shown) => !shown)}>
                      {showPassword ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
                          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A9.7 9.7 0 0 1 12 5c5 0 9 4.5 9 7a11 11 0 0 1-2.3 3.7M6.6 6.6A11.6 11.6 0 0 0 3 12c0 2.5 4 7 9 7a10 10 0 0 0 3.4-.6" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
                          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 12c0-2.5 4-7 9-7s9 4.5 9 7-4 7-9 7-9-4.5-9-7Z" />
                          <circle cx="12" cy="12" r="2.5" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
                {error && <p ref={errorRef} tabIndex={-1} className="portal-auth-alert alert alert-danger" role="alert">{error}</p>}
                <button ref={submitRef} type="submit" className="btn btn-primary portal-auth-submit">Đăng nhập</button>
              </form>

              {!isManagement && (
                <div className="portal-auth-links">
                  <button type="button" className="btn btn-link" onClick={startPasswordReset}>Quên mật khẩu?</button>
                  <button type="button" className="btn btn-link" onClick={startActivation}>Kích hoạt tài khoản</button>
                </div>
              )}
            </>
          )}

          {view === 'activation' && (
            <form onSubmit={submitActivation} noValidate>
              {!activationVerified ? (
                <>
                  <div className="portal-auth-field">
                    <label htmlFor="activation-identifier" className="form-label">MSSV</label>
                    <input id="activation-identifier" ref={activationIdentifierRef} name="studentCode" className="form-control"
                      inputMode="numeric" required autoComplete="username" spellCheck="false" value={identifier}
                      onChange={(event) => { setIdentifier(event.target.value); setError('') }} />
                  </div>
                  <div className="portal-auth-field">
                    <label htmlFor="activation-code" className="form-label">Mã kích hoạt</label>
                    <input id="activation-code" name="activationCode" className="form-control" autoComplete="one-time-code" spellCheck="false"
                      required aria-describedby="activation-code-help" value={activationCode}
                      onChange={(event) => { setActivationCode(event.target.value); setError('') }} />
                    <p id="activation-code-help" className="portal-auth-help">Mã có thời hạn và dùng một lần. Liên hệ quản trị viên nếu chưa nhận được mã.</p>
                  </div>
                </>
              ) : (
                <>
                  <p className="portal-auth-verified">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6" /></svg>
                    Đã xác minh mã cho MSSV <strong>{identifier.trim()}</strong>
                  </p>
                  <p id="activation-password-help" className="portal-auth-help">Mật khẩu từ 8 đến 128 ký tự.</p>
                  <div className="portal-auth-field">
                    <label htmlFor="activation-password" className="form-label">Mật khẩu mới</label>
                    <input id="activation-password" ref={activationPasswordRef} name="newPassword" type="password" className="form-control" required
                      minLength={8} maxLength={128} autoComplete="new-password" aria-describedby="activation-password-help"
                      value={initialPassword} onChange={(event) => { setInitialPassword(event.target.value); setError('') }} />
                  </div>
                  <div className="portal-auth-field">
                    <label htmlFor="activation-password-confirmation" className="form-label">Nhập lại mật khẩu mới</label>
                    <input id="activation-password-confirmation" name="confirmPassword" type="password" className="form-control" required maxLength={128}
                      autoComplete="new-password" value={initialPasswordConfirmation}
                      onChange={(event) => { setInitialPasswordConfirmation(event.target.value); setError('') }} />
                  </div>
                </>
              )}
              {error && <p ref={errorRef} tabIndex={-1} className="portal-auth-alert alert alert-danger" role="alert">{error}</p>}
              <button type="submit" className="btn btn-primary portal-auth-submit">
                {activationVerified ? 'Hoàn tất kích hoạt' : 'Xác minh mã'}
              </button>
              <div className="portal-auth-links">
                <button type="button" className="btn btn-link" onClick={backToLogin}>Về đăng nhập</button>
              </div>
            </form>
          )}

          {view === 'reset' && (
            <StudentPasswordReset onRequestReset={onRequestReset} onResetPassword={onResetPassword} onBack={backToLogin} />
          )}

          {view !== 'reset' && (
            <details className="portal-auth-demo">
              <summary>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
                Tài khoản dùng thử
              </summary>
              <p className="portal-auth-demo__note">
                Chạy trong trình duyệt, không gọi máy chủ. Mật khẩu chung <code>{demoPassword}</code>.
              </p>
              <ul className="portal-auth-demo__list">
                {demoStudents.map((student) => (
                  <li key={student.studentId} className="portal-auth-demo__row">
                    <span className="portal-auth-demo__who">
                      <span className="portal-auth-demo__role">Sinh viên</span>
                      <span className="portal-auth-demo__id">{student.studentCode}</span>
                      <span className="portal-auth-demo__name">{student.fullName}</span>
                    </span>
                    <button type="button" className="btn btn-sm btn-outline-secondary"
                      aria-label={'Điền tài khoản ' + student.studentCode}
                      onClick={() => fillDemoStudent(student)}>Điền</button>
                  </li>
                ))}
                {Object.entries(demoManagementAccounts).map(([role, account]) => (
                  <li key={role} className="portal-auth-demo__row">
                    <span className="portal-auth-demo__who">
                      <span className="portal-auth-demo__role">{account.label}</span>
                      <span className="portal-auth-demo__id">{account.username}</span>
                    </span>
                    <button type="button" className="btn btn-sm btn-outline-secondary"
                      aria-label={'Điền tài khoản ' + account.username}
                      onClick={() => fillDemoManagement(role)}>Điền</button>
                  </li>
                ))}
                {demoPendingStudent && (
                  <li className="portal-auth-demo__row">
                    <span className="portal-auth-demo__who">
                      <span className="portal-auth-demo__role">Chờ kích hoạt</span>
                      <span className="portal-auth-demo__id">{demoPendingStudent.studentCode}</span>
                      <span className="portal-auth-demo__name">Mã {demoStudentActivation.activationCode}</span>
                    </span>
                    <button type="button" className="btn btn-sm btn-outline-secondary"
                      aria-label={'Điền mã kích hoạt ' + demoPendingStudent.studentCode}
                      onClick={() => fillDemoActivation(demoPendingStudent)}>Điền mã</button>
                  </li>
                )}
              </ul>
              <div className="portal-auth-demo__footer">
                <button type="button" className="btn btn-link" onClick={onPreview}>Xem cổng sinh viên với hồ sơ mẫu</button>
                {adminPreviewAvailable && <a className="btn btn-link" href="#admin">Mở khu quản trị (bỏ qua đăng nhập)</a>}
              </div>
            </details>
          )}

          <a className="portal-auth-verify" href="#tra-cuu">Tra cứu chứng nhận công khai</a>
        </section>
      </div>
      <footer className="portal-auth-brand__footer">
        © 2012–2026 HUTECH University. All rights reserved | Version 1.0
      </footer>
    </main>
  )
}
