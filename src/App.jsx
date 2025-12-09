import React from "react"
import ExpenseForm from "./components/ExpenseForm"
import ExpenseList from "./components/ExpenseList"
import { useSelector } from "react-redux"
function App() {

  const expanses = useSelector((state) => state.expanse.expanses)

  // const total = expanses.reduce((sum, exp) => sum + Number(exp.amount), 0);
  const total = expanses.reduce((sum, exp) => {
  if (exp.type === "income") {
    return sum + Number(exp.amount);
  } else {
    return sum - Number(exp.amount);
  }
}, 0);


  return (
    <>
      <div className="flex">
        <div className="flex  bg-amber-500 flex-col h-screen w-1/2">
          <ExpenseForm />
          <ExpenseList />
        </div>
        <div className="h-screen w-1/2 bg-amber-300">
          <h1
            className="p-2 m-2 text-2xl text-center ${}"
          >Balance : {total}</h1>
        </div>
      </div>
    </>
  )
}

export default App
