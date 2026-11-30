
import { useState } from 'react'
import './MyInventory.css'

function MyInventory({ items, onAdd, onDelete, initialCategory = 'All Categories' }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(initialCategory)

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      category === 'All Categories' ||
      item.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <main className="main inventory-main">

      {/* Page Header */}

      <header className="inventory-header">
        <div>
          <h1>My Inventory</h1>
          <p>Manage and keep track of everything at home.</p>
        </div>
      </header>

      {/* Search and Filters */}

      <div className="inventory-toolbar">

        <div className="inventory-search">

          <svg viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 4 4" />
          </svg>

          <input
            type="text"
            placeholder="Search for an item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All Categories</option>
          <option>Kitchen</option>
          <option>Bathroom</option>
          <option>Bedroom</option>
          <option>Living Room</option>
          <option>Cleaning</option>
          <option>Other</option>
        </select>

        <button
          className="inventory-add-button"
          onClick={onAdd}
        >
          + Add New Item
        </button>

      </div>

      {/* All Items Table */}

      <section className="inventory-table-card">

        <div className="inventory-table-title">
          <h2>All Items</h2>
          <p>{items.length} items in your home inventory</p>
        </div>

        <div className="inventory-table">

          <div className="inventory-table-header">
            <span>ITEM</span>
            <span>CATEGORY</span>
            <span>QUANTITY</span>
            <span>STATUS</span>
            <span>ACTIONS</span>
          </div>

          {filteredItems.map((item) => (

            <div className="inventory-row" key={item.id}>

              <span className="inventory-item-name">

                <input
                  type="checkbox"
                  aria-label={`Select ${item.name}`}
                />

                {item.name}

              </span>

              <span>{item.category}</span>

              <span>{item.quantity}</span>

              <span>
                <span
                  className={
                    item.status === 'Available'
                      ? 'inventory-available'
                      : 'inventory-warning'
                  }
                >
                  {item.status}
                </span>
              </span>

              <span className="inventory-actions">

                <button
                  type="button"
                  title="Edit item"
                  aria-label={`Edit ${item.name}`}
                  onClick={() => alert(`Edit ${item.name}`)}
                >
                  <svg viewBox="0 0 24 24">
                    <path d="m14 5 5 5M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16z" />
                  </svg>
                </button>

                <button
                  type="button"
                  title="Delete item"
                  aria-label={`Delete ${item.name}`}
                  onClick={() => onDelete(item.id)}
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" />
                  </svg>
                </button>

              </span>

            </div>

          ))}

          {filteredItems.length === 0 && (
            <p className="inventory-empty">
              No items found.
            </p>
          )}

        </div>

      </section>

    </main>
  )
}

export default MyInventory
