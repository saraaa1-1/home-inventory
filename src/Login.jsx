
import './Login.css'
import homeImage from './assets/home-inventory-images/home-illustration.jpeg'

function Login({ onLogin }) {
  const handleSubmit = (event) => {
    event.preventDefault()

    const firstName = event.target.firstName.value.trim()
    const email = event.target.email.value.trim()

    onLogin(firstName, email)
  }

  return (
    <div className="login-page">

      <div className="login-image">
        <img src={homeImage} alt="Home illustration" />
      </div>

      <div className="login-content">
        <div className="login-form">

          <svg
            className="login-logo"
            viewBox="0 0 48 48"
            preserveAspectRatio="none"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 22L24 5L43 22V43H5V22Z" />
            <path
              d="M24 31C19 27 17 25 17 22C17 17 23 16 24 21C25 16 31 17 31 22C31 25 29 27 24 31Z"
              fill="currentColor"
            />
          </svg>

          <h2>Home Inventory</h2>

          <h1>Welcome&nbsp;back! 💜</h1>

          <p className="login-subtitle">
            Log in to manage your home inventory.
          </p>

          <form className="login-fields" onSubmit={handleSubmit}>

            <label htmlFor="firstName">FIRST NAME</label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              placeholder="Enter your first name"
              required
            />

            <label htmlFor="email">EMAIL ADDRESS</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="sara@example.com"
              required
            />

            <label htmlFor="password">PASSWORD</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••••"
              required
            />

            <button type="submit">Log In</button>
          </form>

          <a href="#" className="forgot-password">
            Forgot your password?
          </a>

          <p className="create-account">
            New here? <a href="#">Create an account</a>
          </p>

        </div>
      </div>

    </div>
  )
}

export default Login
