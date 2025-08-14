import { configureStore } from '@reduxjs/toolkit';
import counterSlice from './counter';
import authSlice from './auth';


const store = configureStore({
    reducer: { counter: counterSlice, auth: authSlice }
});

export default store;

/***  This code can be used for when NOT using redux tool kit *****/ 
// const counterReducer = (state = initialState , action) => {
    
//     if (action.type === 'increment') {
//         return { 
//             counter: state.counter + action.amount,
//             showCounter: state.showCounter
//         }
//     }
//     if( action.type === 'decrement'){
//         return {
//             counter: state.counter - action.amount,
//             showCounter: state.showCounter
//         }
//     }
//     if(action.type === 'toggle'){
//         return {
//             showCounter: !state.showCounter,
//             counter:state.counter
//         }
//     }
//     return state
// }

