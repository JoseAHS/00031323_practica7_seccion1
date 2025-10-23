import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Register() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useContext(AuthContext);
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(nombre, email, password);
      alert('Registro exitoso. Inicia sesión.');
      nav('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Error registro');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <div><input placeholder="Nombre" value={nombre} onChange={e=>setNombre(e.target.value)} /></div>
      <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
      <div><input placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} type="password" /></div>
      <button type="submit">Registrar</button>
    </form>
  );
}
