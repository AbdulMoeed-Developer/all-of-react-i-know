import { useContext } from "react";
import Header from "./components/Header";
import Meals from "./components/Meals";
import Cart from "./components/Cart";
import { CartContextProvider } from "./store/CartContext";
import { UserProgressContextProvider } from "./store/UserProgressContext";
import CartCheckout from "./components/CartCheckout";

function App() {
  return (
    <UserProgressContextProvider>
    <CartContextProvider>
      <Header/>
      <Meals />
      <Cart />
      <CartCheckout/>
    </CartContextProvider>
    </UserProgressContextProvider>
  );
}

export default App;
