import React, { useState } from 'react'

const ExpenseCard = ({ expense, handleDeleteExpense,handleEditExpense }) => {
  return (
      <div>
         <div className='bg-pink-200 border-2 rounded-xl shadow-lg  h-fit p-10 mt-20 ml-10'>
      <div>
        <h2 className=' flex gap-2'>
          <span className='text-gray-900  text-xl font-bold'>
            Title :</span><span className={`text-red-500 text-xl font-bold 
              ${expense.title.length > 10 ? 'break-word' : ''}`}>

            {expense.title}</span></h2>
        <h2 className=' flex gap-2'>
          <span className='text-gray-900  text-xl font-bold'>
            Amount :</span><span className='text-red-500 text-xl font-bold'>

            {expense.amount}</span></h2>
        <h2 className=' flex gap-2'>
          <span className='text-gray-900  text-xl font-bold'>
            Category :</span><span className='text-red-500 text-xl font-bold'>

            {expense.category}</span></h2>
      </div>

      <div className=' flex gap-3'>
        <button className=' mt-4 text-xl bg-blue-500 rounded-xl px-4 py-3 cursor-pointer'
        onClick={()=>{handleEditExpense(expense)}}
        >Edit</button>
        <button className='mt-4 text-xl bg-red-500 rounded-xl px-4 py-3 cursor-pointer'
          onClick={() => {handleDeleteExpense(expense.id) }}
        >Delete</button>
      </div>
    </div>
  </div>
  )
}

export default ExpenseCard
