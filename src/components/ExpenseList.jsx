import ExpenseCard from './ExpenseCard'

const ExpenseList = ({expenses,handleDeleteExpense,handleEditExpense}) => {

  return (
    <div className='flex flex-wrap gap-4 justify-start'>
        {expenses&&expenses.map((expense)=>{
          return <ExpenseCard  key={expense.id} expense={expense} handleDeleteExpense={handleDeleteExpense}
          handleEditExpense={handleEditExpense}
          />
        })}      
    </div>
  )
}

export default ExpenseList
