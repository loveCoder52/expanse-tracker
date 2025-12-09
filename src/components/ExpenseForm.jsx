import { nanoid } from '@reduxjs/toolkit';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux'
import { addExpanse } from '../feature/ExpanseSlice';

function ExpenseForm() {

  const [amount, setAmount] = useState([]);
  const [discription, setDiscription] = useState([]);
  const [type, setType] = useState('income')
  const [date, setDate] = useState(()=>new Date().toISOString().slice(0, 10))

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!amount || !discription) {
      alert("please set amount and discription.");
      return;
    }

    const newExpanse = {
      id: nanoid(),
      amount: parseFloat(amount),
      discription, type, date,
    };

    dispatch(addExpanse(newExpanse))

    setAmount('');
    setDiscription('');
    setType('income')
    setDate(new Date().toISOString().slice(0, 10));

  }

  return (
    <div className='p-2 border m-2'>
      <form
        onSubmit={handleSubmit}
        className='flex flex-col m-3'>
        <div>
          <input
            className='px-3 py-2 bg-zinc-500 m-2 outline-none'
            placeholder='amount'
            type="Number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <input
            className='px-3 py-2 bg-zinc-500 m-2 outline-none'
            type="text"
            placeholder='Discription'
            value={discription}
            onChange={(e) => setDiscription(e.target.value)}
          />

          <input 
          className='px-3 py-2 bg-zinc-500 m-2 outline-none'
          type="text"
          value={date}
          onChange={(e)=>setDate(e.target.value)}
          />

          <button
            className='p-2 bg-amber-700 m-2 outline-none'
            type='submit'
          >
            Add
          </button>
        </div>

        <div>
          <select
            className="px-4 py-2 bg-zinc-500 m-2 text-white"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="income">Income</option>
            <option value="expanse">Expanse</option>
          </select>
        </div>
      </form>
    </div>
  );
}

export default ExpenseForm;
