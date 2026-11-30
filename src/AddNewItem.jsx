
import { useState } from 'react'
import './AddNewItem.css'

function AddNewItem({ onSave, onCancel, items = [], categories = [] }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [status, setStatus] = useState('Available')
  const [suggestedCategory, setSuggestedCategory] = useState('Kitchen')
  const [showSuggestion, setShowSuggestion] = useState(true)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  // Smart category suggestion
  const getSuggestion = (value) => {
    const item = value.toLowerCase().trim()

    if (
      ['milk', 'rice', 'oil', 'bread', 'coffee', 'sugar', 'food', 'juice'].some(
        word => item.includes(word)
      )
    ) {
      return 'Kitchen'
    }

    if (
      ['shampoo', 'soap', 'towel', 'toothpaste', 'conditioner'].some(
        word => item.includes(word)
      )
    ) {
      return 'Bathroom'
    }

    if (
      ['detergent', 'cleaner', 'sponge', 'dish soap'].some(
        word => item.includes(word)
      )
    ) {
      return 'Cleaning Supplies'
    }

    if (
      ['pillow', 'blanket', 'bedsheet'].some(
        word => item.includes(word)
      )
    ) {
      return 'Bedroom'
    }

    return 'Other'
  }

  // Convert displayed category to existing inventory category
  const getStoredCategory = (categoryName) => {
    return categoryName === 'Cleaning Supplies'
      ? 'Cleaning'
      : categoryName
  }

  // Handle item name
  const handleNameChange = (value) => {
    setName(value)
    setError('')
    setSuccess(false)

    if (value.trim()) {
      setSuggestedCategory(getSuggestion(value))
      setShowSuggestion(true)
    } else {
      setSuggestedCategory('Kitchen')
      setShowSuggestion(true)
    }
  }

  // Accept suggested category
  const acceptSuggestion = () => {
    if (categories.includes(suggestedCategory)) {
      setCategory(getStoredCategory(suggestedCategory))
    }
  }

  // Save new item
  const handleSubmit = (e) => {
    e.preventDefault()

    setSuccess(false)

    if (!name.trim()) {
      setError('required')
      return
    }

    const isDuplicate = items.some(
      item => item.name.trim().toLowerCase() === name.trim().toLowerCase()
    )

    if (isDuplicate) {
      setError('duplicate')
      return
    }

    if (!category) {
      alert('Please select a category.')
      return
    }

    setError('')

    const newItem = {
      name: name.trim(),
      category: getStoredCategory(category),
      quantity,
      status,
    }

    onSave(newItem)
    setSuccess(true)
  }

  return (
    <main className="main add-item-main">

      <header className="add-item-header">
        <h1>Add New Item</h1>
        <p>Add an item to keep your inventory up to date.</p>
      </header>

      <form className="add-item-card" onSubmit={handleSubmit}>

        <div className="form-heading">
          <h2>Item Details</h2>
          <p>Enter the details below. Required fields are marked with *.</p>
        </div>

        <div className="item-form-grid">

          {/* Item Name */}

          <div className="form-group">
            <label htmlFor="item-name">ITEM NAME *</label>

            <input
              id="item-name"
              type="text"
              placeholder="e.g., Rice"
              value={name}
              onChange={e => handleNameChange(e.target.value)}
              className={error === 'required' ? 'input-error' : ''}
            />

            {error === 'required' && (
              <small className="field-error">
                * Item name is required
              </small>
            )}

            {error === 'duplicate' && (
              <div className="duplicate-message">
                <strong>Duplicate Item ⚠️</strong>
                <small>This item already exists in your inventory.</small>
              </div>
            )}
          </div>

          {/* Category */}

          <div className="form-group">
            <label htmlFor="item-category">CATEGORY *</label>

            <select
              id="item-category"
              className="custom-select"
              value={category}
              onChange={e => setCategory(e.target.value)}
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
          </div>

          {/* Quantity */}

          <div className="form-group">
            <label>QUANTITY *</label>

            <div className="quantity-control">

              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                −
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>

            </div>
          </div>

          {/* Status */}

          <div className="form-group">
            <label htmlFor="item-status">STATUS *</label>

            <select
              id="item-status"
              className="custom-select"
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option value="Available">Available</option>
              <option value="Need to Buy">Need to Buy</option>
            </select>
          </div>

        </div>

        {/* Smart Suggestion */}

        {showSuggestion && (
          <>
            <div className="suggested-label">Suggested</div>

            <div className="suggestion-box">

              <div className="suggestion-details">
                <span className="suggestion-icon">✧</span>

                <div>
                  <strong>Suggested Category</strong>
                  <p>{suggestedCategory}</p>
                  <small>
                    Based on the item name, we suggest this category.
                  </small>
                </div>
              </div>

              <div className="suggestion-actions">

                <button
                  type="button"
                  className="accept-button"
                  onClick={acceptSuggestion}
                >
                  Accept
                </button>

                <button
                  type="button"
                  className="change-button"
                  onClick={() => {
                    setShowSuggestion(false)
                    setCategory('')
                  }}
                >
                  Change
                </button>

              </div>

            </div>
          </>
        )}

        {/* Action Buttons */}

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
          >
            Save Item
          </button>

        </div>

        {success && (
          <div className="success-message">
            <span>✔</span>
            Your item has been added to your inventory
          </div>
        )}

      </form>

    </main>
  )
}

export default AddNewItem
