import React, { useEffect, useState } from 'react'

const ExpenseForm = ({ editExpense, handleExpenseSubmit, isEdit, categoryList }) => {


    const [title, setTitle] = useState(editExpense ? editExpense.title : '');
    const [amount, setAmount] = useState(editExpense ? editExpense.amount : '');
    const [category, setCategory] = useState(editExpense ? editExpense.category : '');

    useEffect(() => {
        setAmount(editExpense ? Number(editExpense.amount) : '')
        setCategory(editExpense ? editExpense.category : '')
        setTitle(editExpense ? editExpense.title : '')
    }, [editExpense])

    const handleSubmit = (e) => {
        e.preventDefault();
        let expenseObj = {
            id: editExpense ? editExpense.id : Date.now(),
            title: title,
            amount: Number(amount),
            category: category
        }
        let type = "add";
        //    console.log("expenseObject "+expenseObj)
        if (editExpense) {
            type = "edit";
        }
        handleExpenseSubmit(expenseObj, type)
        setTitle('')
        setAmount('')
        setCategory('')
        
    }
   function handleSelect(e){
        setCategory(e.target.value)
    }

    return (
        <div className=' flex justify-center rounded-2xl mt-4'>
            <form onSubmit={handleSubmit} className='text-black bg-amber-100 p-4 w-96'>
                <div className=' flex flex-col gap-3 '>
                    <input
                        value={title}
                        onChange={(e) => { setTitle(e.target.value) }}
                        className='border-amber-200 border-2  outline-none rounded-xl px-10 py-3' type="text" name="" id="" placeholder='add expense title' />
                    <input
                        value={amount}
                        onChange={(e) => { setAmount(e.target.value) }}
                        className='border-amber-200 border-2  outline-none rounded-xl px-10 py-3' type="number" name="" id="" placeholder='amount' />
                    {/* <input 
                value={category}
                onChange={(e)=>{setCategory(e.target.value)}}
                className='border-amber-200  border-2  outline-none rounded-xl px-10 py-3' type="text" name="" id=""  placeholder='category'/> */}
                    <select className='border-amber-200 border-2  outline-none rounded-xl px-10 py-3'
                        value={category}
                        onChange={handleSelect} 
                         name="category">
                             <option value="">Select Category</option>
                        {categoryList.length>0 && categoryList.map((cat, idx) => {
                            return <option key={idx} value={cat}>{cat}</option>
                        })}
                    </select>
                </div>
                <div className=' mt-2'>
                    <button type='submit' className='bg-blue-500 px-4 py-3 text-white text-xl font-bold rounded-xl'
                    >
                        {isEdit ? <span>Update</span> : <span>
                            Save
                        </span>}</button>
                </div>
            </form>

        </div>
    )
}

export default ExpenseForm
