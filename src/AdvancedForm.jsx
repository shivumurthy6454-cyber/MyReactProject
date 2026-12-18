
import React, { useState } from "react";

function AdvancedForm() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Form Validation
  function validateForm() {

    let isValid = true;

    // Name Validation
    if (name.trim() === "") {
      setNameError("Name is required");
      isValid = false;
    } else {
      setNameError("");
    }

    // Email Validation
    if (!email.includes("@") || !email.includes(".")) {
      setEmailError("Enter a valid email");
      isValid = false;
    } else {
      setEmailError("");
    }

    // Password Validation
    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      isValid = false;
    } else {
      setPasswordError("");
    }

    return isValid;
  }

  // Form Submission
  function handleSubmit(e) {
    e.preventDefault();

    if (validateForm()) {

      alert("Registration Successful!");

      setName("");
      setEmail("");
      setPassword("");
    }
  }

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
<p style={{ color: "red" }}>{nameError}</p>
        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
<p style={{ color: "red" }}>{emailError}</p>
        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
<p style={{ color: "red" }}>{passwordError}</p>
        <br /><br />

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default AdvancedForm;
