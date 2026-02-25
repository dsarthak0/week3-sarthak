
import useCounterStore from '../../stores/useCounterStore'

function CounterDisplay(){
    const {count,increment,decrement,multiplyBy}=useCounterStore()

    return (
        <div>
            Count:{count}
            <button onClick={increment}>add</button>
            <button onClick={decrement}>dec</button>
            <button onClick={()=>multiplyBy(2)}>multply</button>
{/*         

            <button onClick={()=>incrementBy(10,20)}>multiply</button> */}
            
            
        </div>
    )
}
export default CounterDisplay