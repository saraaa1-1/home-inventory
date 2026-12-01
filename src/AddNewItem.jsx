
import { useEffect, useRef, useState } from 'react'
import './AddNewItem.css'

function AddNewItem({ onSave, onCancel, items = [], categories = [] }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [status, setStatus] = useState('Available')
  const [suggestedCategory, setSuggestedCategory] = useState('Other')
  const [showSuggestion, setShowSuggestion] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [saving, setSaving] = useState(false)

  // Adaptive UX states
  const [highContrast, setHighContrast] = useState(false)
  const [stuckHelp, setStuckHelp] = useState(false)
  const [quantityHelp, setQuantityHelp] = useState(false)
  const [errorCount, setErrorCount] = useState(0)
  const [lastActivity, setLastActivity] = useState(Date.now())

  // Adaptive UX settings
  const autoHighContrast = errorCount >= 3
  const contrastEnabled = highContrast || autoHighContrast
  const cognitiveSupportActive = stuckHelp || errorCount >= 2

  const nameRef = useRef(null)

  const getSuggestion = (value) => {
    const item = value.toLowerCase().trim()
    const rules = [
      ['Kitchen', ['milk', 'rice', 'oil', 'bread', 'coffee', 'sugar', 'food', 'juice', 'flour', 'pasta']],
      ['Bathroom', ['shampoo', 'soap', 'towel', 'toothpaste', 'conditioner', 'toothbrush']],
      ['Cleaning Supplies', ['detergent', 'cleaner', 'sponge', 'dish soap', 'bleach', 'disinfectant']],
      ['Bedroom', ['pillow', 'blanket', 'bedsheet', 'mattress', 'duvet']],
      ['Living Room', ['remote', 'cushion', 'lamp', 'curtain', 'decoration']]
    ]

    return rules.find(([, words]) =>
      words.some(word => item.includes(word))
    )?.[0] || 'Other'
  }

  const getStoredCategory = (value) =>
    value === 'Cleaning Supplies' ? 'Cleaning' : value

  const touch = () => setLastActivity(Date.now())

  useEffect(() => {
    if (!name.trim() || category) {
      setStuckHelp(false)
      return undefined
    }

    const timer = window.setTimeout(() => setStuckHelp(true), 12000)
    return () => window.clearTimeout(timer)
  }, [name, category, lastActivity])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCancel?.()

      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault()
        document.querySelector('.add-item-card')?.requestSubmit()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onCancel])

  const handleNameChange = (value) => {
    setName(value)
    setError('')
    setSuccess(false)
    setLastActivity(Date.now())

    if (value.trim()) {
      const suggestion = getSuggestion(value)
      setSuggestedCategory(suggestion)
      setShowSuggestion(true)
    } else {
      setSuggestedCategory('Other')
      setShowSuggestion(true)
    }
  }

  const acceptSuggestion = () => {
    const stored = getStoredCategory(suggestedCategory)
    const matching = categories.find(
      item => getStoredCategory(item) === stored
    )

    if (matching) {
      setCategory(getStoredCategory(matching))
    } else {
      setError('category-missing')
    }

    touch()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSuccess(false)

    let nextError = ''

    if (!name.trim()) {
      nextError = 'required'
    } else if (
      items.some(
        item => item.name.trim().toLowerCase() === name.trim().toLowerCase()
      )
    ) {
      nextError = 'duplicate'
    } else if (!category) {
      nextError = 'category'
    } else if (
      !Number.isInteger(Number(quantity)) || Number(quantity) < 1
    ) {
      nextError = 'quantity'
    }

    if (nextError) {
      setError(nextError)
      setErrorCount(count => count + 1)
      touch()

      if (nextError === 'required') {
        nameRef.current?.focus()
      }

      return
    }

    setError('')
    setSaving(true)

    try {
      const saved = await onSave({
        name: name.trim(),
        category: getStoredCategory(category),
        quantity: Number(quantity),
        status
      })

      if (saved === false) {
        throw new Error('The item could not be saved. Please try again.')
      }

      setSuccess(true)
      setName('')
      setCategory('')
      setQuantity(1)
      setStatus('Available')
      setErrorCount(0)
      setStuckHelp(false)
      setSuggestedCategory('Other')
      setShowSuggestion(true)
      nameRef.current?.focus()
    } catch (saveError) {
      setError('save')
      setErrorCount(count => count + 1)
      console.error('Unable to save inventory item:', saveError)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main
      className={`main add-item-main${contrastEnabled ? ' adaptive-high-contrast' : ''}${cognitiveSupportActive ? ' cognitive-support-active' : ''}`}
      onKeyDown={touch}
      onClick={touch}
    >
      <header className="add-item-header">
        <div>
          <h1>Add New Item</h1>
          <p>Add an item to keep your inventory up to date.</p>
        </div>

        <button
          type="button"
          className="contrast-toggle"
          aria-pressed={contrastEnabled}
          onClick={() => setHighContrast(value => !value)}
          disabled={autoHighContrast}
        >
          {autoHighContrast
            ? 'High contrast (automatic)'
            : highContrast
              ? 'Standard contrast'
              : 'High contrast'}
        </button>
      </header>

      <form className="add-item-card" onSubmit={handleSubmit} noValidate>
        <div className="form-heading">
          <h2>Item Details</h2>
          <p>Enter the details below. Required fields are marked with *.</p>

          {cognitiveSupportActive && (
            <p className="adaptive-mode-note" role="status">
              Simplified guidance is active. Complete the required fields one at a time.
            </p>
          )}
        </div>

        <div className="item-form-grid">
          <div className="form-group">
            <label htmlFor="item-name">ITEM NAME *</label>
            <input
              ref={nameRef}
              id="item-name"
              type="text"
              placeholder="e.g., Rice"
              value={name}
              onChange={event => handleNameChange(event.target.value)}
              aria-invalid={error === 'required' || error === 'duplicate'}
              aria-describedby="item-name-help item-name-error"
            />

            <small id="item-name-help" className="field-hint">
              Type a name to receive a category suggestion.
            </small>

            {error === 'required' && (
              <small id="item-name-error" className="field-error" role="alert">
                Item name is required.
              </small>
            )}

            {error === 'duplicate' && (
              <div id="item-name-error" className="duplicate-message" role="alert">
                <strong>Duplicate item</strong>
                <small>
                  This item already exists in your inventory. Try a different name.
                </small>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="item-category">CATEGORY *</label>
            <select
              id="item-category"
              className="custom-select"
              value={category}
              aria-invalid={error === 'category'}
              aria-describedby={
                error === 'category' || error === 'category-missing'
                  ? 'category-error'
                  : undefined
              }
              onChange={event => {
                setCategory(event.target.value)
                setError('')
                touch()
              }}
            >
              <option value="">Select a category</option>
              {categories.map(categoryName => (
                <option
                  key={categoryName}
                  value={getStoredCategory(categoryName)}
                >
                  {categoryName}
                </option>
              ))}
            </select>

            {(error === 'category' || error === 'category-missing') && (
              <small id="category-error" className="field-error" role="alert">
                {error === 'category'
                  ? 'Please choose a category before saving.'
                  : 'This suggested category is not in your category list. Please choose one manually.'}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="item-quantity">QUANTITY *</label>

            <div className="quantity-control" aria-describedby="quantity-help-text">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => {
                  setQuantity(value => Math.max(1, Number(value) - 1))
                  touch()
                }}
              >
                −
              </button>

              <output id="item-quantity" aria-live="polite">
                {quantity}
              </output>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => {
                  setQuantity(value => Number(value) + 1)
                  touch()
                }}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="inline-help-button"
              aria-expanded={quantityHelp}
              onClick={() => setQuantityHelp(value => !value)}
            >
              What does quantity mean?
            </button>

            {quantityHelp && (
              <small id="quantity-help-text" className="adaptive-help">
                Enter how many units you own. For example, 3 bottles means quantity 3. The minimum is 1.
              </small>
            )}

            {error === 'quantity' && (
              <small className="field-error" role="alert">
                Quantity must be a whole number greater than zero.
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="item-status">STATUS *</label>
            <select
              id="item-status"
              className="custom-select"
              value={status}
              onChange={event => {
                setStatus(event.target.value)
                touch()
              }}
            >
              <option value="Available">Available</option>
              <option value="Need to Buy">Need to Buy</option>
            </select>
          </div>
        </div>

        {showSuggestion && (
          <section className="adaptive-suggestion" aria-live="polite">
            <div className="suggestion-details">
              <span className="suggestion-icon" aria-hidden="true">✧</span>
              <div>
                <strong>Suggested Category</strong>
                <p>{suggestedCategory}</p>
                <small>
                  Suggested from the item name. You can change it at any time.
                </small>
              </div>
            </div>

            <div className="suggestion-actions">
              <button
                type="button"
                className="accept-button"
                onClick={acceptSuggestion}
              >
                Accept suggestion
              </button>

              <button
                type="button"
                className="change-button"
                onClick={() => {
                  setShowSuggestion(false)
                  setCategory('')
                  touch()
                }}
              >
                Choose manually
              </button>
            </div>
          </section>
        )}

        {stuckHelp && !category && (
          <aside className="adaptive-help stuck-help" role="status">
            <strong>Need a hand?</strong> Choose a category from the list, or use “Accept suggestion” to fill it in for you.

            <button
              type="button"
              onClick={() => {
                setShowSuggestion(true)
                document.getElementById('item-category')?.focus()
              }}
            >
              Help me choose
            </button>
          </aside>
        )}

        {errorCount >= 2 && (
          <aside className="adaptive-help repeated-error-help" role="status">
            <strong>Let’s make this easier.</strong> Check that the item has a unique name, a category, and a quantity of at least 1. Non-essential hints are reduced while you recover. You can use Tab to move between fields and Ctrl/⌘ + Enter to save.
          </aside>
        )}

        {error === 'save' && (
          <div className="field-error form-wide-error" role="alert">
            We couldn’t save this item. Check your connection and try again.
          </div>
        )}

        <div className="add-item-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-item-button"
            disabled={saving}
          >
            {saving ? 'Saving…' : 'Save Item'}
          </button>
        </div>

        {success && (
          <div className="success-message" role="status">
            <span aria-hidden="true">✔</span> Your item has been added to your inventory.
          </div>
        )}
      </form>

      <section className="adaptive-monitor" aria-label="Adaptive UX monitor">
        <div>
          <strong>Adaptive UX Monitor</strong>
          <span>Live form assistance</span>
        </div>

        <dl>
          <div>
            <dt>Validation attempts</dt>
            <dd>{errorCount}</dd>
          </div>

          <div>
            <dt>Category suggestion</dt>
            <dd>
              {name.trim()
                ? `Active: ${suggestedCategory}`
                : 'Waiting for item name'}
            </dd>
          </div>

          <div>
            <dt>Accessibility</dt>
            <dd>
              {autoHighContrast
                ? 'Automatically enabled after repeated errors'
                : highContrast
                  ? 'High contrast on (manual)'
                  : 'Standard contrast'}
            </dd>
          </div>
        </dl>
      </section>

      <p className="keyboard-tip">
        Keyboard: Tab to navigate · Enter to activate · Ctrl/⌘ + Enter to save · Esc to cancel
      </p>
    </main>
  )
}

export default AddNewItem
