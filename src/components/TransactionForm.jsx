import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTransaction } from "../redux/transactionSlice"

function TransactionForm(){

const [text,setText] = useState("")
const [amount,setAmount] = useState("")

const dispatch = useDispatch()

const handleSubmit = (e)=>{

e.preventDefault()

if(text==="" || amount===""){
return
}

const transaction = {
id: Date.now(),
text,
amount: Number(amount)
}

dispatch(addTransaction(transaction))

setText("")
setAmount("")

}

return(

<form onSubmit={handleSubmit} className="mb-6">

<input
className="border rounded p-2 w-full mb-3"
placeholder="Description"
value={text}
onChange={(e)=>setText(e.target.value)}
/>

<input
className="border rounded p-2 w-full mb-3"
placeholder="Amount (+income / -expense)"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<button className="bg-blue-500 hover:bg-blue-600 text-white w-full p-2 rounded-lg">
Add Transaction
</button>

</form>

)

}

export default TransactionForm