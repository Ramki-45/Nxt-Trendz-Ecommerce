// Write your code here
import './index.css'

const CartSummary = props => {
  const {priceVal, quantityCount} = props

  return (
    <div className="total-container">
      <div className="order-container">
        <h1 className="order">Order Total:</h1>
        <h1 className="amount">{`${priceVal}/-`}</h1>
      </div>
      <p className="items">{`${quantityCount} items in cart`}</p>
      <button type="button" className="check-button">
        Checkout
      </button>
    </div>
  )
}

export default CartSummary
