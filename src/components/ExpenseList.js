function ExpenseList({expenses}){
    return(
        <ul>
            {expenses.map((item,id)=>(
                <li key={id}>
                    {item.title}-{item.amount}-({item.category})
                </li>
            ))}
        </ul>
    );
}
export default ExpenseList;