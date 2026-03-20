import { useState } from "react";
import './Counter.css';

function Counter() {
    const [initialValue, setInitialValue] = useState(0);
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(initialValue);

    const handleInitialValueChange = (e) => {
        const newValue = parseInt(e.target.value) || 0;
        setInitialValue(newValue);
    };

    return (
        <div className="counter-card">
            <h1 className="counter-title">Counter App</h1>
            
            <div className="count-display">
                <span className="count-value">{count}</span>
            </div>
            
            <div className="button-group">
                <button className="btn btn-decrement" onClick={decrement}>-</button>
                <button className="btn btn-reset" onClick={reset}>Reset</button>
                <button className="btn btn-increment" onClick={increment}>+</button>
            </div>

            <div className="settings-section">
                <label className="settings-label">
                    <span>Initial Value:</span>
                    <input 
                        type="number" 
                        className="settings-input"
                        value={initialValue} 
                        onChange={handleInitialValueChange} 
                    />
                </label>
            </div>
        </div>
    );
} 

export default Counter;
