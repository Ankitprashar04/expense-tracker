import { useSelector } from "react-redux"

function Balance(){

const transactions =
useSelector(state => state.transactions.list)

const amounts = transactions.map(t => t.amount)

const balance = amounts.reduce((a,b)=>a+b,0)

const income = amounts
.filter(a=>a>0)
.reduce((a,b)=>a+b,0)

const expense = amounts
.filter(a=>a<0)
.reduce((a,b)=>a+b,0)

return(

<div className="mb-6 text-center">

<h2 className="text-gray-600">
Your Balance
</h2>

<p className="text-3xl font-bold mb-4">
₹{balance}
</p>

<div className="grid grid-cols-2 gap-4">

<div className="bg-green-100 rounded-lg p-3">
<p className="text-green-700 font-semibold">
Income
</p>
<p className="text-green-700">
₹{income}
</p>
</div>

<div className="bg-red-100 rounded-lg p-3">
<p className="text-red-700 font-semibold">
Expense
</p>
<p className="text-red-700">
₹{Math.abs(expense)}
</p>
</div>

</div>

</div>

)

}

export default Balance