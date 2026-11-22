import { useState } from 'react';

// export default function ControlledInput() {
//   const [name, setName] = useState('');

//   return (
//     <>
//       <input value={name} onChange={(event) => setName(event.target.value)} />

//       <p>Hello,{name || 'stranger'}</p>
//       <p>{name.length}</p>
//     </>
//   );
// }

export default function simpleForm() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [error, setError] = useState('');

  function handelChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function HandelSumbit(e) {
    e.preventDefault();

    if (form.name.trim() === '' || !form.email.includes('@')) {
      setError('plz enter ur name and email');
      return;
    }
    setError('');
    console.log(`sent: ${form}`);
  }
  return (
    <form onSubmit={HandelSumbit}>
      <input
        name="name"
        value={form.name}
        onChange={handelChange}
        placeholder="enter your name"
      />
      <input
        name="email"
        value={form.email}
        onChange={handelChange}
        placeholder="enter your email"
      />

      <button className="bg-blue-600 text-white">Save</button>

      <p className="text-rose-400">{error}</p>
    </form>
  );
}
