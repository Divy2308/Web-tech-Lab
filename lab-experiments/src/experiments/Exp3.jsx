// Experiment 3: Form Validation
import { useState } from "react";

function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) {
    errors.name = "Name is required.";
  } else if (fields.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!fields.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^\d{10}$/.test(fields.phone.replace(/\D/g, ""))) {
    errors.phone = "Enter a valid 10-digit phone number.";
  }

  if (!fields.password) {
    errors.password = "Password is required.";
  } else if (fields.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  if (!fields.confirm) {
    errors.confirm = "Please confirm your password.";
  } else if (fields.confirm !== fields.password) {
    errors.confirm = "Passwords do not match.";
  }

  if (!fields.age) {
    errors.age = "Age is required.";
  } else if (isNaN(fields.age) || Number(fields.age) < 18 || Number(fields.age) > 120) {
    errors.age = "Age must be between 18 and 120.";
  }

  return errors;
}

export default function Exp3() {
  const [fields, setFields] = useState({
    name: "", email: "", phone: "", password: "", confirm: "", age: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    const updated = { ...fields, [name]: value };
    setFields(updated);
    if (touched[name]) {
      setErrors(validate(updated));
    }
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(fields));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(fields).map((k) => [k, true]));
    setTouched(allTouched);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  }

  function reset() {
    setFields({ name: "", email: "", phone: "", password: "", confirm: "", age: "" });
    setErrors({});
    setTouched({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="experiment-content">
        <h2>Experiment 3: Form Validation</h2>
        <div className="success-card">
          <div className="success-icon">✅</div>
          <h3>Registration Successful!</h3>
          <p>Welcome, <strong>{fields.name}</strong>! Your details have been submitted.</p>
          <table className="summary-table">
            <tbody>
              <tr><th>Name</th><td>{fields.name}</td></tr>
              <tr><th>Email</th><td>{fields.email}</td></tr>
              <tr><th>Phone</th><td>{fields.phone}</td></tr>
              <tr><th>Age</th><td>{fields.age}</td></tr>
            </tbody>
          </table>
          <button className="demo-btn primary" onClick={reset}>Register Another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="experiment-content">
      <h2>Experiment 3: Form Validation</h2>
      <p className="exp-description">
        Demonstrates client-side form validation with real-time error feedback.
        Fields are validated on blur and on submit.
      </p>

      <form className="validation-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            id="name" name="name" type="text"
            className={`form-input ${errors.name && touched.name ? "input-error" : ""}`}
            value={fields.name} onChange={handleChange} onBlur={handleBlur}
            placeholder="John Doe"
          />
          {errors.name && touched.name && <span className="error-msg">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email" name="email" type="email"
            className={`form-input ${errors.email && touched.email ? "input-error" : ""}`}
            value={fields.email} onChange={handleChange} onBlur={handleBlur}
            placeholder="john@example.com"
          />
          {errors.email && touched.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            id="phone" name="phone" type="tel"
            className={`form-input ${errors.phone && touched.phone ? "input-error" : ""}`}
            value={fields.phone} onChange={handleChange} onBlur={handleBlur}
            placeholder="9876543210"
          />
          {errors.phone && touched.phone && <span className="error-msg">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="age">Age *</label>
          <input
            id="age" name="age" type="number"
            className={`form-input ${errors.age && touched.age ? "input-error" : ""}`}
            value={fields.age} onChange={handleChange} onBlur={handleBlur}
            placeholder="25"
          />
          {errors.age && touched.age && <span className="error-msg">{errors.age}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password *</label>
          <input
            id="password" name="password" type="password"
            className={`form-input ${errors.password && touched.password ? "input-error" : ""}`}
            value={fields.password} onChange={handleChange} onBlur={handleBlur}
            placeholder="Min 6 characters"
          />
          {errors.password && touched.password && <span className="error-msg">{errors.password}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="confirm">Confirm Password *</label>
          <input
            id="confirm" name="confirm" type="password"
            className={`form-input ${errors.confirm && touched.confirm ? "input-error" : ""}`}
            value={fields.confirm} onChange={handleChange} onBlur={handleBlur}
            placeholder="Re-enter password"
          />
          {errors.confirm && touched.confirm && <span className="error-msg">{errors.confirm}</span>}
        </div>

        <button type="submit" className="demo-btn primary full-width">
          Register
        </button>
      </form>

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li>HTML5 form elements: <code>input</code>, <code>label</code>, <code>form</code></li>
          <li>Client-side validation with regex patterns</li>
          <li>Real-time error feedback on blur and submit</li>
          <li>Controlled inputs with React state</li>
        </ul>
      </div>
    </div>
  );
}
