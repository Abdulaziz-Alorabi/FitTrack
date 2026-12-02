import React, { useState } from 'react';
import { sendData } from './api.js';

export default function Auth({ onLogin }) {
    const [register, setRegister] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        let action = 'login';
        if (register) {
            action = 'register';
        }
        try {
            const result = await sendData('auth.php?action=' + action, 'POST', {
                name: name, email: email, password: password
            });
            onLogin(result.user);
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <section className="panel login">
            <h2>{register ? 'Create an account' : 'Log in'}</h2>
            <p>Plan workouts and track your progress.</p>
            <form onSubmit={handleSubmit}>
                {register && <label>Name<input required maxLength="80" value={name} onChange={e => setName(e.target.value)} /></label>}
                <label>Email<input type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
                <label>Password<input type="password" required minLength="8" maxLength="72" value={password} onChange={e => setPassword(e.target.value)} /></label>
                <button type="submit">{register ? 'Register' : 'Log in'}</button>
            </form>
            <p className="error" role="alert">{error}</p>
            <button className="secondary" onClick={() => { setRegister(!register); setError(''); }}>
                {register ? 'Already have an account? Log in' : 'New user? Register'}
            </button>
        </section>
    );
}
