import { useEffect, useRef, useState } from 'react'
import ThemeToggleButton from './components/ThemeToggleButton.jsx'

export default function StudentPasswordReset({ onRequestReset, onResetPassword, onBack }) {
  const [studentCode, setStudentCode] = useState('')
  const [resetRequest, setResetRequest] = useState(null)
  const [resetCode, setResetCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState('')
  const [completed, setCompleted] = useState(false)
  const codeRef = useRef(null)
  const resetCodeRef = useRef(null)
  const errorRef = useRef(null)

  // Same rule as the sign-in form: move focus for keyboard users, not for a
  // phone where the keyboard would open over the form.
  useEffect(() => {
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false
    if (!finePointer) return
    if (resetRequest) resetCodeRef.current?.focus()
    else codeRef.current?.focus()
  }, [resetRequest])

  useEffect(() => {
    if (error) errorRef.current?.focus()
  }, [error])

  function requestReset(event) {
    event.preventDefault()
    const result = onRequestReset(studentCode.trim())
    setError(result.error)
    if (result.error) return
    setResetRequest(result)
    setResetCode('')
    setNewPassword('')
    setConfirmation('')
  }

  function resetPassword(event) {
    event.preventDefault()
    if (newPassword !== confirmation) {
      setError('Mật khẩu nhập lại chưa khớp.')
      return
    }
    const message = onResetPassword(studentCode.trim(), resetCode.trim(), newPassword)
    setError(message)
    if (message) return
    setCompleted(true)
    setResetRequest(null)
    setResetCode('')
    setNewPassword('')
    setConfirmation('')
  }

  if (completed) {
    return (
      <>
        <ThemeToggleButton />
        <p className="alert alert-success" role="status">Đã đặt lại mật khẩu. Đăng nhập bằng mật khẩu mới trong phiên này.</p>
        <button type="button" className="btn btn-primary portal-auth-submit" onClick={onBack}>Về đăng nhập</button>
      </>
    )
  }

  return (
    <>
      {/* §6.10: this view owns the screen's toggle; StudentLogin hides its own
          while the reset form is open. */}
      <ThemeToggleButton />
      {!resetRequest && (
        <p className="portal-auth-help portal-auth-help--lead">Mã xác nhận hiển thị trong phiên này thay vì gửi email.</p>
      )}
      {!resetRequest ? (
        <form onSubmit={requestReset}>
          <label className="form-label" htmlFor="reset-student-code">MSSV</label>
          <input id="reset-student-code" ref={codeRef} name="studentCode" className="form-control mb-3" required inputMode="numeric"
            autoComplete="username" value={studentCode}
            onChange={(event) => { setStudentCode(event.target.value); setError('') }} />
          {error && <p ref={errorRef} tabIndex={-1} className="alert alert-danger" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary portal-auth-submit">Yêu cầu đặt lại mật khẩu</button>
        </form>
      ) : (
        <form onSubmit={resetPassword} noValidate>
          <p>MSSV <strong>{studentCode.trim()}</strong></p>
          <p className="portal-auth-code">
            Mã xác nhận <code>{resetRequest.code}</code> · Có hiệu lực 15 phút, dùng một lần.
          </p>
          <p className="small"><a href={'#dat-lai-mat-khau?' + new URLSearchParams({ mssv: studentCode.trim(), ma: resetRequest.code })}>Mở liên kết đặt lại mật khẩu</a><br />Liên kết chỉ dùng trong tab này.</p>
          {[
            ['reset-code', 'Mã xác nhận', 'text', resetCode, setResetCode, 'resetCode'],
            ['reset-password', 'Mật khẩu mới', 'password', newPassword, setNewPassword, 'newPassword'],
            ['reset-confirmation', 'Nhập lại mật khẩu mới', 'password', confirmation, setConfirmation, 'confirmPassword'],
          ].map(([id, label, type, value, setValue, name]) => (
            <div className="mb-3" key={id}>
              <label htmlFor={id} className="form-label">{label}</label>
              <input id={id} name={name} className="form-control" type={type} required maxLength={128}
                ref={id === 'reset-code' ? resetCodeRef : undefined}
                autoComplete={type === 'password' ? 'new-password' : 'one-time-code'}
                value={value} onChange={(event) => { setValue(event.target.value); setError('') }} />
            </div>
          ))}
          <p className="portal-auth-help">Mật khẩu từ 8 đến 128 ký tự.</p>
          {error && <p ref={errorRef} tabIndex={-1} className="alert alert-danger" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary portal-auth-submit">Đặt lại mật khẩu</button>
          <button type="button" className="btn btn-link px-0 mt-2" onClick={() => { setResetRequest(null); setResetCode(''); setNewPassword(''); setConfirmation(''); setError('') }}>
            Yêu cầu mã mới
          </button>
        </form>
      )}
      <button type="button" className="btn btn-link px-0 mt-2" onClick={onBack}>Về đăng nhập</button>
    </>
  )
}
