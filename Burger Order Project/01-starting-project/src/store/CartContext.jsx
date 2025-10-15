import { createContext, useReducer } from "react";

// 🔷 1. Create the context with initial structure
export const CartContext = createContext({
  items: [],
  addItem: (item) => {},
  removeItem: (item) => {},
  clearCart: () => {}
});

// 🔷 2. Define reducer
function cartReducer(state, action) {
  if (action.type === "ADD_ITEM") {
    const existingCartItemIndex = state.items.findIndex(
      (item) => item.id === action.item.id
    );

    const updatedItems = [...state.items];

    if (existingCartItemIndex > -1) {
      const existingItem = updatedItems[existingCartItemIndex];
      const updatedItem = {
        ...existingItem,
        quantity: existingItem.quantity + 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      updatedItems.push({ ...action.item, quantity: 1 });
    }

    return { ...state, items: updatedItems };
  }

  if (action.type === "REMOVE_ITEM") {
    const existingCartItemIndex = state.items.findIndex(
      (item) => item.id === action.item.id
    );

    if (existingCartItemIndex === -1) return state; // item not found

    const updatedItems = [...state.items];
    const existingItem = updatedItems[existingCartItemIndex];

    if (existingItem.quantity === 1) {
      updatedItems.splice(existingCartItemIndex, 1); // remove item completely
    } else {
      const updatedItem = {
        ...existingItem,
        quantity: existingItem.quantity - 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    }

    return { ...state, items: updatedItems };
  }

  if(action.type === 'CLEAR_CART'){
    return { ...state, items: []}
  }

  return state;
}

// 🔷 3. Create provider
export function CartContextProvider({ children }) {
  const [cartState, dispatchCartAction] = useReducer(cartReducer, { items: [] });

  function addItem(item) {
    dispatchCartAction({ type: "ADD_ITEM", item });
  }

  function removeItem(item) {
    dispatchCartAction({ type: "REMOVE_ITEM", item });
  }

  function clearCart(){
    dispatchCartAction({type: 'CLEAR_CART'})
  }

  const cartContext = {
    items: cartState.items,
    addItem,
    removeItem,
    clearCart
  };
  console.log(cartContext)

  return (
    <CartContext.Provider value={cartContext}>
      {children}
    </CartContext.Provider>
  );
}
