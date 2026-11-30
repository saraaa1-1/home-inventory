
import './ShoppingList.css'

function ShoppingList({ items, onTogglePurchased }) {
  return (
    <main className="main shopping-list-main">

      <header className="shopping-list-header">
        <h1>Shopping List</h1>
        <p>Everything you need to restock at home.</p>
      </header>

      <section className="shopping-list-card">

        <div className="shopping-list-title">
          <h2>Items to Buy</h2>
          <p>
            Check items off as you shop. Your inventory will update when marked purchased.
          </p>
        </div>

        <div className="shopping-list-items">

          {items.map(item => (
            <div className="shopping-list-row" key={item.id}>

              <input
                type="checkbox"
                checked={item.status === 'Available'}
                onChange={() => onTogglePurchased(item.id)}
                aria-label={`Mark ${item.name} as purchased`}
              />

              <span className={
                item.status === 'Available'
                  ? 'shopping-item-name purchased'
                  : 'shopping-item-name'
              }>
                {item.name}
              </span>

              <span className="shopping-item-category">
                {item.category}
              </span>

              <span className="shopping-item-quantity">
                × {item.quantity}
              </span>

            </div>
          ))}

          {items.length === 0 && (
            <p className="shopping-list-empty">
              No items in your shopping list.
            </p>
          )}

        </div>

      </section>

    </main>
  )
}

export default ShoppingList
