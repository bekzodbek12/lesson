import React from "react";
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from "./counterSlice";

const Counter = () => {
    const count = useSelector((state) => state.Counter.value);

    const dispatch = useDispatch();


    return (
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => dispatch(increment())} >+</button>
            <button onClick={() => dispatch(increment())} >-</button>
        </div>
    )
}

export default Counter  