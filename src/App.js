import React,{useState} from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
function App(){
  const [expenses,setExpenses]=useState([]);
  const [filter,setFilter]=useState("All");
  const addExpense=(expense)=>{
    setExpenses([...expenses,expense]);
  };
  const filteredExpenses= filter==="All"? expenses:expenses.filter((e)=>e.category===filter);
  const total=filteredExpenses.reduce((sum,e)=>sum+Number(e.amount),0);
  return(
    <div style={{padding:"20px",maxWidth:"500px",margin:"auto"}}>
      <h1>Expense Tracker</h1>
      <ExpenseForm addExpense={addExpense}/>
      <h3>Total spend:{total}</h3>
      <select value={filter} onChange={(e)=>setFilter(e.target.value)}>
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>
      <ExpenseList expenses={filteredExpenses}/>
    </div>
  );

}
export default App;