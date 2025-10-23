import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await API.get('/auth/me');
        setData(res.data.user);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Bienvenido: {user?.nombre}</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}
