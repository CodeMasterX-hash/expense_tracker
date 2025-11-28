import React,{useState} from "react";
function ExpenseForm({addExpense}){
    const [title,setTitle]=useState("");
    const [amount,setAmount]=useState("");
    const [category,setCategory]=useState("Food");
    const submitHandler=(e)=>{
        e.preventDefault();
        addExpense({title,amount,category});
        setTitle("");
        setAmount("");
    };
    return(
        <form onSubmit={submitHandler}>
            <input type="text" placeholder="Expense Title" value={title} onChange={(e)=>setTitle(e.target.value)} required/>
            <input type="Number" placeholder="Amount" value={amount} onChange={(e)=>setAmount(e.target.value)} required/>
            <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Other</option>
            </select>
            <button type="submit">Add Expense</button>
        </form>
    );
}
export default ExpenseForm;