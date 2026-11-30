
import { useState, useEffect } from 'react'
import './Settings.css'

function Settings({ fullName, email, onSave }) {
  const [nameInput, setNameInput] = useState(fullName)
  const [emailInput, setEmailInput] = useState(email)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setNameInput(fullName)
    setEmailInput(email)
  }, [fullName, email])

  const handleSave = () => {
    onSave(nameInput, emailInput)
    setSaved(true)

    setTimeout(() => {
      setSaved(false)
    }, 3000)
  }

  return (
    <main className="main settings-main">

      <header className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account and preferences.</p>
      </header>

      <section className="settings-card">

        <div className="settings-card-heading">
          <h2>Account Information</h2>
          <p>Update your personal details.</p>
        </div>

        {/* Profile Information */}

        <div className="settings-profile">

          <div className="settings-avatar">
            <svg viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="8"
                r="3.5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="M5.5 20c.4-4 2.7-6 6.5-6s6.1 2 6.5 6"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div>
            <h3>{fullName || 'Sara Ali'}</h3>
            <p>Personal account</p>
          </div>

        </div>

        {/* Account Fields */}

        <div className="settings-fields">

          <div className="settings-field">
            <label htmlFor="fullName">FULL NAME</label>

            <input
              id="fullName"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
          </div>

          <div className="settings-field">
            <label htmlFor="email">EMAIL ADDRESS</label>

            <input
              id="email"
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
            />
          </div>

        </div>

        {/* Save Changes */}

        <div className="settings-actions">

          {saved && (
            <span className="settings-success">
              Changes saved successfully!
            </span>
          )}

          <button onClick={handleSave}>
            Save Changes
          </button>

        </div>

      </section>

    </main>
  )
}

export default Settings
