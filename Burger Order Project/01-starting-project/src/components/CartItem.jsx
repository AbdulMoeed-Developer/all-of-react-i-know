import { currencyFormater } from "../util/formatting";

export default function CartItem({name,quantity, price, increase, decrease}) {
   return(
    <li className="cart-item">
        <p>
            {name} - {quantity} x {currencyFormater.format(price)}
        </p>
        <p className="cart-item-actions">
            <button onClick={decrease}>-</button>
            <span>{quantity}</span>
            <button onClick={increase}>+</button>
        </p>
    </li>
   )
}