import Button from "./Button";
import Modal from "./Modal";
import { currencyFormater } from "../util/formatting";
import { useContext } from "react";
import { CartContext } from "../store/CartContext";
import UserProgressContext from "../store/UserProgressContext";
import CartItem from "./CartItem";

export default function Cart(){
    const ctx = useContext(CartContext)
    const userProgressCtx = useContext(UserProgressContext)

    const cartTotal = ctx.items.reduce(
        (totalPrice, item)=> totalPrice + item.quantity * item.price,
        0
    )
    function handleClose(){
      userProgressCtx.hideCart();
    }

      return(
        <Modal className="cart" open={userProgressCtx.progress === 'cart'} onClose={userProgressCtx.progress === 'cart'? handleClose:null}>
            <h2>Cart</h2>
            <ul>
              {ctx.items.map((item,index)=>(
                <CartItem key={item.id} name={item.name} price={item.price} quantity={item.quantity} increase={()=>ctx.addItem(item)} decrease={()=>ctx.removeItem(item)} />
              ))}
            </ul>
            <p className="cart-total">{currencyFormater.format(cartTotal)}</p>
            <p className="modal-action">
                <Button onClick={userProgressCtx.hideCart} textOnly>Close</Button>
                 {ctx.items.length > 0 && <Button onClick={userProgressCtx.showCheckout}>Checkout</Button>}
            </p>
        </Modal>
      )
}