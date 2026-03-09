import { createSlice } from "@reduxjs/toolkit"

const savedTransactions =
JSON.parse(localStorage.getItem("transactions")) || []

const transactionSlice = createSlice({

  name:"transactions",

  initialState:{
    list: savedTransactions
  },

  reducers:{

    addTransaction:(state,action)=>{
      state.list.push(action.payload)

      localStorage.setItem(
        "transactions",
        JSON.stringify(state.list)
      )
    },

    deleteTransaction:(state,action)=>{

      state.list = state.list.filter(
        t => t.id !== action.payload
      )

      localStorage.setItem(
        "transactions",
        JSON.stringify(state.list)
      )
    }

  }

})

export const { addTransaction, deleteTransaction } =
transactionSlice.actions

export default transactionSlice.reducer