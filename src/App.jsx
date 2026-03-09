import Balance from "./components/Balance"
import TransactionForm from "./components/TransactionForm"
import TransactionList from "./components/TransactionList"

function App(){

return(

<div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 flex items-center justify-center p-4">

<div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">

<h1 className="text-3xl font-bold text-center mb-6">
💰 Expense Tracker
</h1>

<Balance/>

<TransactionForm/>

<TransactionList/>

</div>

</div>

)

}

export default App