import { createSlice } from '@reduxjs/tillkit'

const initialstate = {
    value: 0,
}

const counterSlice = createSlice({
    name: 'counter',
    initialstate,
    reducer: {
        increment: (state) => { state.value += 1; },
        decrement: (state) => { state.value -= 1; },
        incrementByAmout: (state, action) => {state.value += action.payload; }, 
    },
});

export const { increment, decrement, incrementByAmout } = counterSlice.actions;
export default counterSlice.reducer;