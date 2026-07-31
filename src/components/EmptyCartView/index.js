import {Link} from 'react-router-dom'
import './index.css'

const EmptyCartView = () => (
  <div className="empty-view-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
      alt="cart empty"
      className="img"
    />
    <h1 className="cart-empty-heading">Your Cart Is Empty</h1>
    <Link to="/products">
      <button className="shop-now-btn" type="button">
        Shop Now
      </button>
    </Link>
  </div>
)

export default EmptyCartView
