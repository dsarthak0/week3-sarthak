import { useShallow } from "zustand/shallow";
import useCartStore from "../../stores/useCartStore";

function CartSummary(){
    const {getTotalItems,getTotalPrice}=useCartStore(
        useShallow((state)=>(
            {
                getTotalItems:state.getTotalItems,
                getTotalPrice:state.getTotalPrice,
            }
        ))
    )
      return (
    <div style={{ padding: '8px 16px', background: '#fef9e7', borderRadius: '4px' }}>
      <span>Items in cart: {getTotalItems()}</span>
      <span style={{ marginLeft: '16px' }}>
        Total: ${getTotalPrice().toFixed(2)}
      </span>
    </div>
  )
}
 
export default CartSummary

