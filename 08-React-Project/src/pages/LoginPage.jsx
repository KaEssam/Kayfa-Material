import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { login } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');

  const { login: saveLogin } = useAuth();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      console.log('user', data);
      saveLogin(data);
      navigate('/', { replace: true });
    },
  });
  function handelSubmit(e) {
    e.preventDefault();

    if (!username.trim() || !password) {
      setFormError('Pleas Enter your Username and Paswword');
    }

    setFormError('');
    mutation.mutate({ username: username.trim(), password });
  }
  return (
    <div>
      <h1>Login Page</h1>
      <form onSubmit={handelSubmit}>
        <div>
          <label>Username:</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {formError && <p className="text-red-600">{formError}</p>}
        {mutation.isError && (
          <p className="text-red-600">Wrong username or password</p>
        )}
        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Logging in...' : 'login'}
        </button>
      </form>
    </div>
  );
}
