import { useSelector,useDispatch } from "react-redux"
import { deleteTransaction } from "../redux/transactionSlice"

function TransactionList(){

const transactions =
useSelector(state => state.transactions.list)

const dispatch = useDispatch()

return(

<div>

<h2 className="font-semibold mb-3">
Transaction History
</h2>

{transactions.map((t)=>(

<div
key={t.id}
className="flex justify-between items-center border rounded p-2 mb-2"
>

<span>{t.text}</span>

<span className={t.amount>0 ? "text-green-600":"text-red-600"}>
₹{t.amount}
</span>

<button
onClick={()=>dispatch(deleteTransaction(t.id))}
className="text-red-500 text-sm"
>
Delete
</button>

</div>

))}

</div>

)

}

export default TransactionList