function App() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const appName = import.meta.env.VITE_APP_NAME;
  const mode = import.meta.env.MODE;
  const isDev = import.meta.env.DEV;
  const isProd = import.meta.env.PROD;
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div>
      <h1>{appName}</h1>

      <h3>Environment Details</h3>

      <p>API URL: {apiUrl}</p>
      <p>Mode: {mode}</p>
      <p>Development: {String(isDev)}</p>
      <p>Production: {String(isProd)}</p>
      <p>Base URL: {baseUrl}</p>
    </div>
  );
}

export default App;