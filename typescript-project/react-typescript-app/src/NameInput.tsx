import { useState } from 'react';

function NameInput() {
  const [name, setName] = useState('');

  return (
    <div>
      <h2>Name Input</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Your Name: {name}</p>
    </div>
  );
}

export default NameInput;