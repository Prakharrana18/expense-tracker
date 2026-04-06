import React, { use, useEffect, useMemo, useReducer, useState } from 'react'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList';
import Search from '../components/Search';
import { filterData, useDebounce } from '../api/Search';

const initialState = {
  expense: JSON.parse(localStorage.getItem("expenses")) || [],
}
const reducer = (state, action) => {
  switch (action.type) {
    case "add":
      return {
        ...state,
        expense: [...state.expense, action.payload]
      }
    case "delete":
      console.log(action.payload);
      return {
        expense: state.expense.filter((exp) => exp.id !== action.payload)
      }
    case "edit":
      console.log("edit  " + JSON.stringify(action.payload.title));

      return {
        ...state,
        expense: state.expense.map((exp) =>
          exp.id === action.payload.id ? { ...exp, ...action.payload } : exp)
      }

    default:
      return state;
  }
}
const Home = () => {

  const [state, dispatch] = useReducer(reducer, initialState)
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [editExpense, setEditExpense] = useState();
  const [isEdit, setIsEdit] = useState(false)
  const [expenseCal, setExpenseCal] = useState("Total")
  const [search,setSearch]= useState('')
  
  const debounceSearch = useDebounce(search,300);
  const filter = filterData(debounceSearch,state.expense)
  console.log(filter)

  const categoryList = [
    "Food",
    "Travel",
    "Shopping"
  ]


  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(state.expense))
  }, [state])

  // this will calculate the total expense
  const totalExpense = useMemo(() => {
    return computeExpense(state.expense);
  }, [state.expense, expenseCal])

  function computeExpense(item) {
    //this reduce function calaculte the expense its intital value is 0
    // console.log(expenseCal)
    let total = item.reduce((acc, item) =>
        acc + (expenseCal==="Total"?item.amount:
          expenseCal.toLowerCase()===item.category.toLowerCase()?item.amount:0), 0)
    return total;
  }
  // console.log(totalExpense)


  function handleExpenseSubmit(expense, type) {

    if (!expense.title.trim() ||expense.amount<=0|| !expense.category.trim()) return
    console.log(type)
    dispatch({ type: type, payload: expense })

    setEditExpense()
    setIsEdit(false)
    // setShowExpenseForm(false)
  }

  function handleDeleteExpense(id) {

    dispatch({ type: "delete", payload: id })
    // console.log(expense.title)
  }

  function handleEditExpense(expense) {
    setEditExpense(expense)
    setShowExpenseForm(true)
    setIsEdit(true)
  }

  return (
    <div className='w-full text-white'>
      <div className='' >
        <div className='flex justify-center pt-3'>
          <button className='cursor-pointer rounded-2xl 
        bg-blue-500 text-white p-4 text-2xl font-bold text-center'
            onClick={() => { setShowExpenseForm(!showExpenseForm) }}
          >Create Expense</button>
        </div>

        {showExpenseForm &&
          <div>
            <ExpenseForm categoryList={categoryList} isEdit={isEdit} editExpense={editExpense} handleExpenseSubmit={handleExpenseSubmit} />
          </div>
        }



        <div className='flex gap-3 text-center items-center'>
          {/* <span className=' text-white'>Total Expense : </span>

         <span>{totalExpense}</span> */}

          <select className=' border-2  bg-gray-400 text-xl font-bold outline-none rounded-xl px-10 py-3'
            value={expenseCal}
            onChange={(e) => {setExpenseCal(e.target.value) }}
            name="category">
              <option>Total</option>
            {categoryList.length > 0 && categoryList.map((cat, idx) => {
              return <option key={idx} value={cat}>{cat}</option>
            })}
          </select>
          <h2 className=' text-green-400  font-bold text-2xl text-center'>: {totalExpense}</h2>

        </div>
            <div className=' flex justify-center'>
            <Search  search ={search} setSearch={setSearch}/>
            </div>
        {<ExpenseList expenses={filter} handleDeleteExpense={handleDeleteExpense}
          handleEditExpense={handleEditExpense}
        />}
      </div>

    </div>
  )
}

export default Home
