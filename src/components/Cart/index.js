import Header from '../Header'
import CartListView from '../CartListView'

import CartContext from '../../context/CartContext'
import CartSummary from '../CartSummary'
import EmptyCartView from '../EmptyCartView'

import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value

      // TODO: Update the functionality to remove all the items in the cart
      const removeCartList = () => {
        removeAllCartItems()
      }

      if (!Array.isArray(cartList)) {
        return null // or render fallback UI
      }

      const sum = cartList.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      )

      return (
        <>
          <Header />
          {cartList.length === 0 ? (
            <EmptyCartView />
          ) : (
            <div className="cart-container">
              <div className="cart-content-container">
                <h1 className="cart-heading">My Cart</h1>
                <div className="rem-button-container">
                  <button
                    className="rem-button"
                    type="button"
                    onClick={removeCartList}
                  >
                    Remove All
                  </button>
                </div>
                <CartListView />

                <div className="Summary-container">
                  <CartSummary priceVal={sum} quantityCount={cartList.length} />
                </div>
              </div>
            </div>
          )}
        </>
      )
    }}
  </CartContext.Consumer>
)
export default Cart
