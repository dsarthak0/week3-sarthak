
 
import { create } from 'zustand'
import type{ CartItem, Product } from '../types'
 
interface CartState {
  items: CartItem[]   // array of cart items (can be empty)
 
  addItem: (product: Product) => void         // add a product to cart
  removeItem: (productId: number) => void     // remove by ID
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void                       // empty the cart
 
  // 'Computed' helpers — these calculate values from items
  getTotalItems: () => number    // sum of all quantities
  getTotalPrice: () => number    // sum of all (price * quantity)
}
 

const useCartStore = create<CartState>()((set, get) => ({
 
  items: [],   
 
  // ── addItem: handles both 'new item' and 'item already in cart' ──
  addItem: (product) => {
 
    // get() reads current state RIGHT NOW
    // We check if this product is already in the cart
    const existing = get().items.find((item) => item.id === product.id)
    //                 ^       ^                ^
    //                 |       |                find() returns the item or undefined
    //                 |       .items is the current items array
    //                 get() reads current store state
 
    if (existing) {
      // Product already in cart — just increase its quantity by 1
      // .map() creates a NEW array (never mutate the original!)
      set((state) => ({
        items: state.items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }  // ← this item: spread + override quantity
            : item                                       // ← other items: return unchanged
        ),
      }))
    } else {
      // New product — add it with quantity: 1
      // [...state.items, newItem] creates a new array with new item at the end
      set((state) => ({
        items: [...state.items, { ...product, quantity: 1 }],
        //      ^^                ^
        //      spread existing   spread product fields + add quantity: 1
      }))
    }
  },
 
  // ── removeItem: filter out the item with this ID ──
  // .filter() returns a new array excluding items that match the condition
  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId),
      //                         ^
      //                         keep items where id is NOT the removed id
    }))
  },
 
  // ── updateQuantity: change quantity or remove if it hits 0 ──
  updateQuantity: (productId, quantity) => {
 

    if (quantity <= 0) {
      get().removeItem(productId)  // reuse the removeItem action!
      return                       // stop here, don't run the code below
    }
 
    // Otherwise update the quantity for this specific product
    set((state) => ({
      items: state.items.map((item) =>
        item.id === productId
          ? { ...item, quantity }  // shorthand: quantity: quantity
          : item
      ),
    }))
  },
 

  clearCart: () => set({ items: [] }),
 

  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0)
  },
 

  getTotalPrice: () => {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  },
 
}));
 
export default useCartStore;

