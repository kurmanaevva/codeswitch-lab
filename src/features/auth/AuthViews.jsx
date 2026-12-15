import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout, rename } from './authSlice';
import { AsyncView, Card } from '../../shared/ui';

export function LoginPage() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });
  const field = (name, type) => (
    <input type={type} placeholder={name} value={form[name]} required
      onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
  );
  return (
    <div className="login"><Card title="CodeSwitch Lab — sign in (any email, password 6+ characters)">
      <form onSubmit={(e) => { e.preventDefault(); dispatch(login(form)); }}>
        {field('email', 'email')} {field('password', 'password')} <button>Sign in</button>
      </form>
      <AsyncView status={status} error={error && 'Sign-in failed: check the password'} />
    </Card></div>
  );
}

export function Profile() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  return (
    <Card title="Profile">
      <p>{user.email}</p>
      <label>Name <input value={user.name} onChange={(e) => dispatch(rename(e.target.value))} /></label>{' '}
      <button onClick={() => dispatch(logout())}>Log out</button>
    </Card>
  );
}
