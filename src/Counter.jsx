import { useState } from "react";
import './Counter.css';

function Counter() {
    const [stepSize, setStepSize] = useState(1);
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + stepSize);
    const decrement = () => setCount(count - stepSize);
    const reset = () => setCount(0);

    const handleStepSizeChange = (e) => {
        const newValue = parseInt(e.target.value);
        setStepSize(isNaN(newValue) ? 0 : newValue);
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
                    <span>Step Size:</span>
                    <input 
                        type="number" 
                        className="settings-input"
                        value={stepSize} 
                        onChange={handleStepSizeChange} 
                    />
                </label>
            </div>
        </div>
    );
} 

export default Counter;
