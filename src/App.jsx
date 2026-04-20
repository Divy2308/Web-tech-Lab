import { useReducer } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Audio',
    price: 2499,
  },
  {
    id: 2,
    name: 'Smart Watch',
    category: 'Wearables',
    price: 3799,
  },
  {
    id: 3,
    name: 'USB-C Keyboard',
    category: 'Accessories',
    price: 1599,
  },
  {
    id: 4,
    name: 'Laptop Stand',
    category: 'Workspace',
    price: 999,
  },
]

const initialCartState = {
  items: [],
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      )

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        }
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      }
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      }

    case 'CLEAR_CART':
      return initialCartState

    default:
      return state
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price)
}

function App() {
  const [cartState, dispatch] = useReducer(cartReducer, initialCartState)

  const totalCount = cartState.items.reduce(
    (total, item) => total + item.quantity,
    0,
  )
  const totalAmount = cartState.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <main className="cart-page">
      <section className="cart-shell" aria-labelledby="cart-title">
        <header className="cart-header">
          <div>
            <p className="eyebrow">Experiment 10</p>
            <h1 id="cart-title">Shopping Cart System</h1>
          </div>
          <div className="cart-badge" aria-label={`${totalCount} cart items`}>
            <span>{totalCount}</span>
            Items
          </div>
        </header>

        <div className="layout">
          <section className="products-panel" aria-labelledby="products-title">
            <div className="section-heading">
              <h2 id="products-title">Products</h2>
              <p>Add items to the cart using reducer actions.</p>
            </div>

            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  <div>
                    <span className="category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{formatPrice(product.price)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch({ type: 'ADD_ITEM', payload: product })
                    }
                  >
                    Add to Cart
                  </button>
                </article>
              ))}
            </div>
          </section>

          <aside className="cart-panel" aria-labelledby="summary-title">
            <div className="section-heading">
              <h2 id="summary-title">Cart Summary</h2>
              <p>Total count updates from reducer state.</p>
            </div>

            {cartState.items.length === 0 ? (
              <div className="empty-cart">Your cart is empty.</div>
            ) : (
              <div className="cart-items">
                {cartState.items.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <div>
                      <h3>{item.name}</h3>
                      <p>
                        {formatPrice(item.price)} x {item.quantity}
                      </p>
                    </div>
                    <div className="item-actions">
                      <button
                        type="button"
                        aria-label={`Remove one ${item.name}`}
                        onClick={() =>
                          dispatch({ type: 'REMOVE_ITEM', payload: item.id })
                        }
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Add one ${item.name}`}
                        onClick={() =>
                          dispatch({ type: 'ADD_ITEM', payload: item })
                        }
                      >
                        +
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="totals">
              <div>
                <span>Total Items</span>
                <strong>{totalCount}</strong>
              </div>
              <div>
                <span>Total Amount</span>
                <strong>{formatPrice(totalAmount)}</strong>
              </div>
            </div>

            <button
              type="button"
              className="clear-cart"
              disabled={cartState.items.length === 0}
              onClick={() => dispatch({ type: 'CLEAR_CART' })}
            >
              Clear Cart
            </button>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default App
