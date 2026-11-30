
import './Categories.css'

import kitchenImage from './assets/home-inventory-images/category-kitchen.jpeg'
import bathroomImage from './assets/home-inventory-images/category-bathroom.jpeg'
import bedroomImage from './assets/home-inventory-images/category-bedroom.jpeg'
import livingRoomImage from './assets/home-inventory-images/category-living-room.jpeg'
import cleaningImage from './assets/home-inventory-images/category-cleaning.jpeg'
import otherImage from './assets/home-inventory-images/category-storage-utilities.jpeg'

function Categories({
  items = [],
  categories = [],
  onViewItems,
  onAddCategory,
  onDeleteCategory
}) {

  const categoryImages = {
    Kitchen: kitchenImage,
    Bathroom: bathroomImage,
    Bedroom: bedroomImage,
    'Living Room': livingRoomImage,
    'Cleaning Supplies': cleaningImage,
    Cleaning: cleaningImage,
    Other: otherImage,
  }

  const getCategoryItems = (categoryName) => {
    if (categoryName === 'Cleaning Supplies' || categoryName === 'Cleaning') {
      return items.filter(
        item =>
          item.category === 'Cleaning' ||
          item.category === 'Cleaning Supplies'
      )
    }

    return items.filter(item => item.category === categoryName)
  }

  return (
    <main className="main categories-main">

      <header className="categories-header">
        <div>
          <h1>Categories</h1>
          <p>Organize your household items by category.</p>
        </div>

        <button
          className="add-category-button"
          onClick={onAddCategory}
        >
          + Add Category
        </button>
      </header>

      <section className="categories-grid">

        {categories.map((category) => {
          const categoryItems = getCategoryItems(category)
          const image = categoryImages[category] || otherImage

          return (
            <div className="category-card" key={category}>

              {/* Small Delete Button */}

              <button
                type="button"
                className="category-delete-button"
                onClick={() => onDeleteCategory(category)}
                title="Delete category"
                aria-label={`Delete ${category}`}
              >
                🗑
              </button>

              {/* Category Heading */}

              <div className="category-card-heading">
                <h2>{category}</h2>
                <p>{categoryItems.length} items</p>
              </div>

              {/* Category Image */}

              <div className="category-card-content">

                <img
                  src={image}
                  alt={category}
                />

                <div className="category-card-info">
                  <strong>{category}</strong>
                  <small>{categoryItems.length} items</small>
                </div>

              </div>

              {/* View Items Button */}

              <button
                className="view-category-button"
                onClick={() => onViewItems(category)}
              >
                View items →
              </button>

            </div>
          )
        })}

      </section>

    </main>
  )
}

export default Categories
