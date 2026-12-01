import { useEffect, useState } from 'react'
import './App.css'
import { supabase } from './supabase'

import Login from './Login'
import MyInventory from './MyInventory'
import AddNewItem from './AddNewItem'
import Categories from './Categories'
import ShoppingList from './ShoppingList'
import Settings from './Settings'

import boxesImage from './assets/home-inventory-images/boxes.jpeg'
import checklistImage from './assets/home-inventory-images/task-checklist.jpeg'
import cartImage from './assets/home-inventory-images/shopping-cart.jpeg'
import basketImage from './assets/home-inventory-images/shopping-basket.jpeg'
import purpleBackground from './assets/home-inventory-images/purple-background.jpeg'

function App() {
  const [currentPage, setCurrentPage] = useState('login')

  // Account information
  const [fullName, setFullName] = useState('Sara Ali')
  const [email, setEmail] = useState('sara@example.com')

  // Inventory items
const [inventoryItems, setInventoryItems] = useState([])

// Load inventory items from Supabase
useEffect(() => {
  const loadItems = async () => {
    const { data, error } = await supabase
      .from('items')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error loading items:', error.message)
      return
    }

    setInventoryItems(
      data.map(item => ({
        id: item.id,
        name: item.item_name,
        category: item.category,
        quantity: item.quantity,
        status: item.status
      }))
    )
  }

  loadItems()
}, [])

  const [selectedCategory, setSelectedCategory] = useState('All Categories')

  // Categories
  const [categories, setCategories] = useState([
    'Kitchen',
    'Bathroom',
    'Bedroom',
    'Living Room',
    'Cleaning Supplies',
    'Other',
  ])

  const recentItems = inventoryItems.slice(-4).reverse()

  const availableCount = inventoryItems.filter(
    item => item.status === 'Available'
  ).length

  const needToBuyCount = inventoryItems.filter(
    item => item.status === 'Need to Buy'
  ).length

  const stats = [
    { title: 'Total Items', count: inventoryItems.length, image: boxesImage },
    { title: 'Available', count: availableCount, image: checklistImage },
    { title: 'Need to Buy', count: needToBuyCount, image: cartImage },
  ]

  // Login
  const handleLogin = (firstName, userEmail) => {
    setFullName(firstName)
    setEmail(userEmail)
    setCurrentPage('dashboard')
  }

// Add new item to Supabase
const addNewItem = async (newItem) => {
  const { data, error } = await supabase
    .from('items')
    .insert([
      {
        item_name: newItem.name,
        category: newItem.category,
        quantity: newItem.quantity,
        status: newItem.status
      }
    ])
    .select()
    .single()

  if (error) {
    console.error('Error saving item:', error.message)
    alert('Save error: ' + error.message)
    return false
  }

  setInventoryItems(previousItems => [
    ...previousItems,
    {
      id: data.id,
      name: data.item_name,
      category: data.category,
      quantity: data.quantity,
      status: data.status
    }
  ])
  return true
}

// Delete item from Supabase
const deleteItem = async (id) => {
  const { error } = await supabase
    .from('items')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting item:', error.message)
    alert('Could not delete item. Please try again.')
    return
  }

  setInventoryItems(previousItems =>
    previousItems.filter(item => item.id !== id)
  )
}

// Toggle item status in Supabase
const togglePurchased = async (id) => {
  const currentItem = inventoryItems.find(item => item.id === id)

  if (!currentItem) return

  const newStatus = currentItem.status === 'Available'
    ? 'Need to Buy'
    : 'Available'

  const { error } = await supabase
    .from('items')
    .update({ status: newStatus })
    .eq('id', id)

  if (error) {
    console.error('Error updating item:', error.message)
    alert('Could not update item. Please try again.')
    return
  }

  setInventoryItems(previousItems =>
    previousItems.map(item =>
      item.id === id ? { ...item, status: newStatus } : item
    )
  )
}
  // Add new category
  const addCategory = () => {
    const categoryName = window.prompt('Enter the new category name:')

    if (categoryName === null) return

    const cleanName = categoryName.trim()

    if (!cleanName) {
      alert('Category name cannot be empty.')
      return
    }

    const alreadyExists = categories.some(
      category => category.toLowerCase() === cleanName.toLowerCase()
    )

    if (alreadyExists) {
      alert('This category already exists.')
      return
    }

    setCategories(previousCategories => [
      ...previousCategories,
      cleanName
    ])

    alert('Category added successfully!')
  }

  // Delete category
  const deleteCategory = (categoryName) => {
    const hasItems = inventoryItems.some(item =>
      categoryName === 'Cleaning Supplies'
        ? item.category === 'Cleaning' || item.category === 'Cleaning Supplies'
        : item.category === categoryName
    )

    if (hasItems) {
      alert('You cannot delete a category that contains items.')
      return
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${categoryName}"?`
    )

    if (!confirmed) return

    setCategories(previousCategories =>
      previousCategories.filter(category => category !== categoryName)
    )

    if (selectedCategory === categoryName) {
      setSelectedCategory('All Categories')
    }

    alert('Category deleted successfully!')
  }

  // Open selected category in My Inventory
  const viewCategoryItems = (categoryName) => {
    setSelectedCategory(
      categoryName === 'Cleaning Supplies' ? 'Cleaning' : categoryName
    )
    setCurrentPage('inventory')
  }

  // Open My Inventory
  const openInventory = () => {
    setSelectedCategory('All Categories')
    setCurrentPage('inventory')
  }

  // Open Shopping List
  const openShoppingList = () => {
    setCurrentPage('shopping')
  }

  // Save account information
  const saveSettings = (newName, newEmail) => {
    setFullName(newName)
    setEmail(newEmail)
  }

  return (
    <>
      {currentPage === 'login' ? (
        <Login onLogin={handleLogin} />
      ) : (
        <div className="app">

          {/* Sidebar */}

          <aside
            className="sidebar"
            style={{ backgroundImage: `url(${purpleBackground})` }}
          >

            <div className="brand">
              <svg
                className="brand-icon"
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

              <h2>Home<br />INVENTORY</h2>
            </div>

            <nav>

              <button
                className={currentPage === 'dashboard' ? 'active' : ''}
                onClick={() => setCurrentPage('dashboard')}
              >
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
                Dashboard
              </button>

              <button
                className={
                  currentPage === 'inventory' || currentPage === 'add'
                    ? 'active'
                    : ''
                }
                onClick={openInventory}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M4 7h16v13H4z" />
                  <path d="M8 7V4h8v3M8 12h8" />
                </svg>
                My Inventory
              </button>

              <button
                className={currentPage === 'categories' ? 'active' : ''}
                onClick={() => setCurrentPage('categories')}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M12 3 21 8v8l-9 5-9-5V8z" />
                  <path d="m8 12 4-3 4 3-4 3z" />
                </svg>
                Categories
              </button>

              <button
                className={currentPage === 'shopping' ? 'active' : ''}
                onClick={openShoppingList}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M3 4h2l2.5 11h10L21 8H6" />
                  <circle cx="9" cy="19" r="1.5" />
                  <circle cx="17" cy="19" r="1.5" />
                </svg>
                Shopping List
              </button>

              <button
                className={currentPage === 'settings' ? 'active' : ''}
                onClick={() => setCurrentPage('settings')}
              >
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="3" />
                  <path d="m19 13 2 1-2 4-2-1-2 1v2h-5v-2l-2-1-2 1-2-4 2-1v-2l-2-1 2-4 2 1 2-1V4h5v2l2 1 2-1 2 4-2 1z" />
                </svg>
                Settings
              </button>

            </nav>

            <div className="sidebar-illustration">
              <img src={basketImage} alt="Home inventory basket" />
            </div>

            <div className="profile">

              <svg
                className="profile-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              </svg>

              <div className="profile-info">
                <strong>{fullName || 'Sara Ali'}</strong>
                <small>Personal account</small>
              </div>

            </div>

          </aside>

          {/* Dashboard */}

          {currentPage === 'dashboard' && (

            <main className="main">

              <div className="page-title">Dashboard</div>

              <header className="dashboard-header">

                <div className="welcome">
                  <h1>Hello, {fullName || 'Sara'}! 👋</h1>
                  <p>Here's a quick overview of your home inventory.</p>
                </div>

                <button
                  className="add-button"
                  onClick={() => setCurrentPage('add')}
                >
                  + Add New Item
                </button>

              </header>

              <section className="stats">

                {stats.map((stat) => (
                  <div className="stat-card" key={stat.title}>

                    <div className="stat-info">
                      <h2>{stat.title}</h2>
                      <p>{stat.count}</p>
                    </div>

                    <img src={stat.image} alt={stat.title} />

                  </div>
                ))}

              </section>

              <section className="dashboard-content">

                <div className="recent">

                  <h2>Recent Items</h2>

                  <div className="table-header">
                    <span>Item</span>
                    <span>Category</span>
                    <span>Quantity</span>
                    <span>Status</span>
                  </div>

                  {recentItems.map((item) => (
                    <div className="item-row" key={item.id}>

                      <span>{item.name}</span>
                      <span>{item.category}</span>
                      <span>× {item.quantity}</span>

                      <span>
                        <span className={
                          item.status === 'Available'
                            ? 'available'
                            : 'warning'
                        }>
                          {item.status}
                        </span>
                      </span>

                    </div>
                  ))}

                </div>

                <div className="shopping-card">

                  <h2>Shopping List</h2>
                  <small>{needToBuyCount} items to buy</small>

                  <div className="shopping-info">
                    <img src={cartImage} alt="Shopping cart" />
                    <strong>{needToBuyCount}</strong>
                  </div>

                  <p>Items need your attention</p>

                  <button
                    className="shopping-button"
                    onClick={openShoppingList}
                  >
                    View Shopping List →
                  </button>

                </div>

              </section>

            </main>

          )}

          {/* My Inventory */}

          {currentPage === 'inventory' && (
            <MyInventory
              items={inventoryItems}
              initialCategory={selectedCategory}
              onAdd={() => setCurrentPage('add')}
              onDelete={deleteItem}
            />
          )}

          {/* Add New Item */}

          {currentPage === 'add' && (
            <AddNewItem
              items={inventoryItems}
              categories={categories}
              onCancel={() => setCurrentPage('inventory')}
              onSave={addNewItem}
            />
          )}

          {/* Categories */}

          {currentPage === 'categories' && (
            <Categories
              items={inventoryItems}
              categories={categories}
              onViewItems={viewCategoryItems}
              onAddCategory={addCategory}
              onDeleteCategory={deleteCategory}
            />
          )}

          {/* Shopping List */}

          {currentPage === 'shopping' && (
            <ShoppingList
              items={inventoryItems}
              onTogglePurchased={togglePurchased}
            />
          )}

          {/* Settings */}

          {currentPage === 'settings' && (
            <Settings
              fullName={fullName}
              email={email}
              onSave={saveSettings}
            />
          )}

        </div>
      )}
    </>
  )
}

export default App
