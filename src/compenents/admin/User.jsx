import React, { useEffect, useState } from 'react';
import axios from 'axios';

const User = () => {
  const [users, setUsers] = useState([]);
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const token = localStorage.getItem('token');

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data.users);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4000/api/users', { nom, prenom, email, password, role }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchUsers();
      setNom(''); setPrenom(''); setEmail(''); setPassword(''); setRole('student');
    } catch (err) {
      alert(err.response?.data?.message || 'خطأ في إضافة المستخدم');
    }
  }

  const toggleActive = async (id) => {
    try {
      await axios.patch(`http://localhost:4000/api/users/${id}/toggle`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchUsers();
    } catch (err) {
      alert('خطأ في تغيير حالة المستخدم');
    }
  }

  const handleUpdateUser = async (id) => {
    const newName = prompt('الاسم الجديد');
    if(!newName) return;
    try {
      await axios.put(`http://localhost:4000/api/users/${id}`, { nom: newName }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchUsers();
    } catch(err) {
      alert('خطأ في تعديل المستخدم');
    }
  }

  return (
    <div>
      <h2>لوحة التحكم</h2>

      <form onSubmit={handleAddUser}>
        <input placeholder="الاسم" value={nom} onChange={e=>setNom(e.target.value)} required />
        <input placeholder="اللقب" value={prenom} onChange={e=>setPrenom(e.target.value)} required />
        <input type="email" placeholder="البريد" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="كلمة المرور" value={password} onChange={e=>setPassword(e.target.value)} required />
        <select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
        <button type="submit">إضافة مستخدم</button>
      </form>

      <h3>قائمة المستخدمين</h3>
      <table border="1">
        <thead>
          <tr>
            <th>الاسم</th>
            <th>اللقب</th>
            <th>البريد</th>
            <th>الدور</th>
            <th>الحالة</th>
            <th>خيارات</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.nom}</td>
              <td>{u.prenom}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.isActive ? 'مفعل' : 'معطل'}</td>
              <td>
                <button onClick={()=>handleUpdateUser(u._id)}>تعديل</button>
                <button onClick={()=>toggleActive(u._id)}>{u.isActive ? 'تعطيل' : 'تفعيل'}</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default User;
