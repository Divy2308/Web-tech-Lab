import { useState } from 'react'
import './login.css'

function LoginForm({ username, password, onUsernameChange, onPasswordChange, onLogin }) {
  return (
    <form className="login-card" onSubmit={onLogin}>
      <div className="card-header">
        <p className="eyebrow">React Props Experiment</p>
        <h1>Login</h1>
        <p>Enter your details to see parent-child communication in action.</p>
      </div>

      <label className="form-field">
        <span>Username</span>
        <input
          type="text"
          value={username}
          onChange={onUsernameChange}
          placeholder="Enter username"
          autoComplete="username"
          required
        />
      </label>

      <label className="form-field">
        <span>Password</span>
        <input
          type="password"
          value={password}
          onChange={onPasswordChange}
          placeholder="Enter password"
          autoComplete="current-password"
          required
        />
      </label>

      <button className="primary-button" type="submit">
        Login
      </button>
    </form>
  )
}

function Greeting({ username, onLogout }) {
  return (
    <section className="login-card greeting-card">
      <div className="success-mark" aria-hidden="true">
        ✓
      </div>
      <div className="card-header">
        <p className="eyebrow">Conditional Rendering</p>
        <h1>Hello, {username}!</h1>
        <p>You are now seeing the greeting view because the parent component updated its login state.</p>
      </div>
      <button className="secondary-button" type="button" onClick={onLogout}>
        Logout
      </button>
    </section>
  )
}

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loggedInUser, setLoggedInUser] = useState('')

  const handleLogin = (event) => {
    event.preventDefault()
    setLoggedInUser(username.trim())
  }

  const handleLogout = () => {
    setLoggedInUser('')
    setUsername('')
    setPassword('')
  }

  return loggedInUser ? (
    <Greeting username={loggedInUser} onLogout={handleLogout} />
  ) : (
    <LoginForm
      username={username}
      password={password}
      onUsernameChange={(event) => setUsername(event.target.value)}
      onPasswordChange={(event) => setPassword(event.target.value)}
      onLogin={handleLogin}
    />
  )
}

export default Login
