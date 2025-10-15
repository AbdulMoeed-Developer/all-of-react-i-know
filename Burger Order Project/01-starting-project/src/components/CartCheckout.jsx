import { useContext } from "react";
import Modal from "./Modal";
import useHttp from "../hooks/useHttp";

import UserProgressContext from "../store/UserProgressContext";
import {CartContext} from "../store/CartContext";
import Input from "./Input";
import Error from "./Error";
import Button from "./Button";

const requestConfig = {
  method: 'POST',
  headers: {
      'Content-Type':'application/json'
  }
}

export default function CartCheckout(){
   const userProgressCtx = useContext(UserProgressContext)
   const ctx = useContext(CartContext)

   const {data, error, sendRequest, isLoading, clearData} = useHttp('http://localhost:3000/orders', requestConfig)

   const cartTotal = ctx.items.reduce(
        (totalPrice, item)=> totalPrice + item.quantity * item.price,
        0
   )

   function handleFinish(){
    userProgressCtx.hideCheckout();
    ctx.clearCart();
    clearData();
   }

   function handleSubmit(event){
      event.preventDefault();

      const fd = new FormData(event.target)
      const customerData = Object.fromEntries(fd.entries())
      
      sendRequest(JSON.stringify({
            order: {
                items: ctx.items,
                customer: customerData
            }
        }))
   }

   function handleClose(){
    userProgressCtx.hideCheckout();
    ctx.clearCart();
   }

   let actions = ( 
    <>
        <Button onClick={userProgressCtx.hideCheckout} type="button" textOnly>Close</Button>
        <Button>Submit Order</Button>
    </>
   )

   if(isLoading){
   actions = <span>Sending order data....</span>
   }

   if(data && !error){
    return <Modal open={userProgressCtx.progress === 'checkout'} onClose={handleClose}>
      <h2>Success!</h2>
      <p>Your order was submitted successfully!!</p>
      <p>
        We will get back to you with more details via email within the next few minutes.
      </p>
      <p className="modal-actions">
        <Button onClick={handleFinish}>Okay</Button>
      </p>
    </Modal>
   }

   return   <Modal className="cart" open={userProgressCtx.progress === 'checkout'} onClose={handleFinish}>
               <form onSubmit={handleSubmit}>
                  <h1>Checkout</h1>
                  <p>Total Amount: {cartTotal}</p>
                  <Input type="text" label="Full Name" id="name" />
                  <Input type="email" label="E-Mail Address" id="email" />
                  <Input type="street" label="Street" id="street" />
                  <div className="control-row">
                    <Input type="postal-code" label="Postal Code" id="postal-code" />
                    <Input type="city" label="City" id="city" />
                  </div>
                  {error && <Error title="Failed to submit order" message={error} />}
                  <p className="modal-action">{actions}</p>

               </form>
            </Modal>
}