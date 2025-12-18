import { useState } from 'react';
import './Login.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage('Iltimos, barcha maydonlarni to‘ldiring');
      return;
    }

    const user = { email, password, isLoggedIn: true };
    localStorage.setItem('user', JSON.stringify(user));

    setMessage('Muvaffaqiyatli login qilindi ✅');
  };

  return (
    <div className="login">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Parol"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Kirish</button>
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
}
