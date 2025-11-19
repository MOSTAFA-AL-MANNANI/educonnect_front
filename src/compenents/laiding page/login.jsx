import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ({ setToken, setRole }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:4000/api/login', { email, password });
      
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      setRole(res.data.user.role);

      if(res.data.user.role === 'admin'){
        navigate('/user');
      } else {
        alert('فقط الأدمن يمكنه تسجيل الدخول هنا');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'حدث خطأ');
    }
  }

  return (
    <div>
      <h2>تسجيل الدخول</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="البريد" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="كلمة المرور" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">تسجيل الدخول</button>
      </form>
    </div>
  );
}

export default Login;
