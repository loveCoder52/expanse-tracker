import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    expanses: [
        { id: 1, amount: "10000", discription: "salary", type: "income", date: `${new Date().toISOString().slice(0, 10)}`  }
    ]
}

export const expanseSlice = createSlice({
    name: "expanse",
    initialState,
    reducers: {
        addExpanse: (state, action) => {
            const expanse = {
                id: nanoid(),
                amount: action.payload.amount,
                discription: action.payload.discription,
                type: action.payload.type || "income",
                date: action.payload.date || `${new Date().toISOString().slice(0, 10)}`
            }
            state.expanses.push(expanse)
        },
        clearAllExpanse: (state) => {
            if(state.expanses && state.expanses.length > 0) {
                state.expanses = [];
            }
            else {
                alert("there is no expenses to remove");
            }
        }
    }
})
export const {addExpanse, clearAllExpanse} = expanseSlice.actions;
export default expanseSlice.reducer;