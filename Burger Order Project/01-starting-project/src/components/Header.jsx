import logoImg from '../assets/logo.jpg'
import Button from './Button'
import { CartContext } from '../store/CartContext'

import { useContext } from 'react'
import UserProgressContext from '../store/UserProgressContext'

export default function Header(){
      const userProgressCtx = useContext(UserProgressContext)
      const cartCtx = useContext(CartContext)
      const totalCartItems = cartCtx.items.reduce((totalNumberOfItems, item)=>{
        return totalNumberOfItems + item.quantity;
      },0)
      
    return (
        <header id="main-header">
            <div id="title">
                <img src={logoImg} alt="A Restaurant" />
                <h1>ReactFood</h1>
            </div>
            <nav>
                <Button onClick={userProgressCtx.showCart} textOnly>Cart ({totalCartItems})</Button>
            </nav>
        </header>
    )
}