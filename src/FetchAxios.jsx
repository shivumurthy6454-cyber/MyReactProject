
import React, { useState } from "react";
import axios from "axios";

function FetchAxios() {

  const [students, setStudents] = useState([]);
  const [axiosStudents, setAxiosStudents] = useState([]);

  const [error, setError] = useState("");
  const [axiosError, setAxiosError] = useState("");

  const [loading, setLoading] = useState(false);
  const [axiosLoading, setAxiosLoading] = useState(false);

  // Fetch API GET Request
  async function getStudents() {

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
       "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const data = await response.json();

      setStudents(data);

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  }

  // Axios GET Request
  async function getStudentsAxios() {

    try {
      setAxiosLoading(true);
      setAxiosError("");

      const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
      );

      setAxiosStudents(response.data);

    } catch (error) {
      setAxiosError(error.message);

    } finally {
      setAxiosLoading(false);
    }
  }

  return (
    <div>

      <h2>Fetch API vs Axios</h2>

      {/* Fetch API Section */}
      <h3>Fetch API</h3>

      <button onClick={getStudents} disabled={loading}>
        {loading ? "Loading..." : "Get Students using Fetch"}
      </button>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {students.map((student) => (
        <div key={student.id}>
          <p>Name: {student.name}</p>
          <p>Email: {student.email}</p>
          <hr />
        </div>
      ))}

      {/* Axios Section */}
      <h3>Axios</h3>

      <button onClick={getStudentsAxios} disabled={axiosLoading}>
        {axiosLoading ? "Loading..." : "Get Students using Axios"}
      </button>

      {axiosError && (
        <p style={{ color: "red" }}>
          {axiosError}
        </p>
      )}

      {axiosStudents.map((student) => (
        <div key={student.id}>
          <p>Name: {student.name}</p>
          <p>Email: {student.email}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}

export default FetchAxios;
