import { useEffect, useState } from 'react';

function App() {
  const [msg, setMsg] = useState('Loading...');

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/health`)
      .then((res) => res.json())
      .then((data) => setMsg(data.message))
      .catch(() => setMsg('Error connecting to backend'));
  }, []);

  return <h1>{msg}</h1>;
}

export default App;