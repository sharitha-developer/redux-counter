import { createSlice } from "@reduxjs/toolkit";

const initialCounterState = { counter:0, showCounter:true}

const counterSlice = createSlice({
    name: 'counter',
    initialState: initialCounterState,
    reducers: {
        increment(state) {
            // you can mutate state here with redux tool kit function
            // with tookit there is a another package imgur which will detect this and clone it and keeps it
            state.counter++;
            
        },
        decrement(state) {
            state.counter--;
        },
        increase(state,action){
            //payload name has to be used here... default property
            state.counter = state.counter + action.payload
        },
        toggleCounter(state) {
            state.showCounter = !state.showCounter
        },
    }
});

export const counterActions = counterSlice.actions;

export default counterSlice.reducer;