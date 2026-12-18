import { useState } from 'react';

function EmailForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setMessage('Email is required');
    } else if (!email.includes('@')) {
      setMessage('Enter a valid email');
    } else {
      setMessage('Form submitted successfully');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Email Form</h2>

      <input
        type="text"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Submit</button>

      {message && <p>{message}</p>}
    </form>
  );
}

export default EmailForm;