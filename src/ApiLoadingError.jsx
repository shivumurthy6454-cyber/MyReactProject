
import React, { useState, useEffect } from "react";

function ApiLoadingError() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Users Function
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

     const data = await response.json();

      // Empty Data Testing
      setUsers(data);

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
  };

  // API Call
  useEffect(() => {
    fetchUsers();
  }, []);

  // Loading Spinner
  if (loading) {
    return (
      <div>
        <h2>Loading users...</h2>
        <div className="spinner"></div>
      </div>
    );
  }

  // Error Handling + Retry Button
  if (error) {
    return (
      <div>
        <h2>Error: {error}</h2>
        <button onClick={fetchUsers}>
          Retry
        </button>
      </div>
    );
  }

  // Empty Data Handling
  if (users.length === 0) {
    return <h2>No users found!</h2>;
  }

  // Display Users
  return (
    <div>
      <h2>Users List</h2>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default ApiLoadingError;
