import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearAllExpanse } from '../feature/ExpanseSlice';

function ExpenseList() {
  const expanses = useSelector((state) => state.expanse.expanses);
  const dispatch = useDispatch();

  return (
    <div className="m-4 w-full">
      <h2 className="text-lg font-semibold mb-2">Expense List</h2>
      <ul className='flex justify-center flex-col'>
        {expanses.map((expanse) => (
          <li key={expanse.id} className={`bg-gray-700 text-white p-2 m-2 w-133 rounded ${expanse.type==='income' ? 'bg-green-500' : 'bg-red-700'}`}>
            💰 {expanse.amount} — {expanse.discription} —`` {expanse.date}
          </li>
        ))}
        <button 
            className='p-2 w-50 rounded bg-red-600'
            onClick={()=> dispatch(clearAllExpanse())}>Clear</button>
      </ul>
    </div>
  );
}

export default ExpenseList;
