import React, { Component } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Crackers', emoji: '🧨' },
  { id: 2, name: 'Lights', emoji: '💡' },
  { id: 3, name: 'Sweets', emoji: '🍬' },
  { id: 4, name: 'Diya', emoji: '🪔' },
  { id: 5, name: 'Lantern', emoji: '🏮' },
  { id: 6, name: 'Flowers', emoji: '🌸' },
]

class App extends Component {
  state = {
    // TODO: Add a key "stage" to manage app flow (values: 'game' | 'cart' | 'celebration')
    stage: 'game',
    // TODO: Add "currentProduct" to store the currently displayed product (initial value null)
    currentProduct: null,
    // TODO: Add "cart" array to store collected products (initial value empty array)
    cart: [],
    // TODO: Add "position" object with 'top' and 'left' values (initially '50%')
    position: { top: '50%', left: '50%' },
  }

  componentDidMount() {
    // TODO: When component mounts, start product appearing interval (call startGameInterval)
    this.startGameInterval()

  }

  componentWillUnmount() {
    // TODO: Clear the interval when component unmounts to prevent memory leaks
    clearInterval(this.intervalId)
  }

  startGameInterval = () => {
    clearInterval(this.intervalId)
    if (this.state.stage !== 'game') return
    this.intervalId = setInterval(() => {
      const randomProduct =
        products[Math.floor(Math.random() * products.length)]
      const randomTop = Math.random() * 90 + 10
      const randomLeft = Math.random() * 90 + 10
      this.setState({
        currentProduct: randomProduct,
        position: { top: `${randomTop}%`, left: `${randomLeft}%` },
      })
    }, 1000)
  }

  handleProductClick = product => {
    this.setState(prevState => {
      if (prevState.cart.find(p => p.id === product.id)) return prevState // avoid duplicates
      const updatedCart = [...prevState.cart, product]
      if (updatedCart.length === 5) {
        setTimeout(() => this.setState({ stage: 'cart' }), 500)
      }
      return { cart: updatedCart }
    })
  }

  handleCheckout = () => {
    this.setState({ stage: 'celebration' })
  }

  // 🎮 Game Stage
  renderGame = () => {
    const { currentProduct, position, cart } = this.state
    return (
      <>
        <div className="cart-badge">🛒 {cart.length}/5</div>
        <h1 className="title">🎉 Catch 5 Diwali Products 🎉</h1>
        <p className="subtitle">Click quickly before it disappears!</p>

        <p className="catch-count">
          Catch <span className="spans">{5 - cart.length} </span>more product
          {5 - cart.length === 1 ? '' : 's'} 🎯
        </p>

        {currentProduct && (
          <div
            className="product"
            style={{ top: position.top, left: position.left }}
            onClick={() => this.handleProductClick(currentProduct)}
          >
            <span className="emoji">{currentProduct.emoji}</span>
            <span>{currentProduct.name}</span>
          </div>
        )}
      </>
    )
  }

  // 🛒 Cart Stage
  renderCart = () => {
    const { cart } = this.state
    return (
      <div className="cart-container">
        <h2>🛒 Your Cart</h2>
        <ul>
          {cart.map(item => (
            <li key={item.id}>
              {item.emoji} {item.name}
            </li>
          ))}
        </ul>
        <button className="checkout-btn" onClick={this.handleCheckout}>
          Checkout
        </button>
      </div>
    )
  }

  // 🎆 Celebration Stage
  renderCelebration = () => {
    const { cart } = this.state
    return (
      <div className="celebration-container">
        <h1 className="happy-diwali">✨ Happy Diwali ✨</h1>

        <div className="decorations">
          {cart.map(item => (
            <div key={item.id} className="decor-item">
              {item.emoji} {item.name}
            </div>
          ))}
        </div>

        {/* 🎇 Fixed quote on bottom-left */}
        <p className="diwali-quote">
          May your life be as bright and colorful as the lights of Diwali! 🪔
        </p>
      </div>
    )
  }

  // 🧠 Stage Renderer
  renderStage = () => {
    const { stage } = this.state

    // TODO: Destructure 'stage' from state
    switch (stage) {
      case 'game':
        return this.renderGame()
      case 'cart':
        return this.renderCart()
      case 'celebration':
        return this.renderCelebration()
      default:
        return null
    }
  }
  
      // TODO: Use switch-case to render based on current stage:
      //   - 'game' → renderGame()
      //   - 'cart' → renderCart()
      //   - 'celebration' → renderCelebration()
  
  render() {
    return <div className="app-container"> {
      this.renderStage()
    }</div>
  }
}

export default App
