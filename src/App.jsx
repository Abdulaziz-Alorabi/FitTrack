import React, { useState, useEffect } from 'react';
import { NavLink, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { getData, sendData } from './api.js';
import Auth from './Auth.jsx';
import Dashboard from './Dashboard.jsx';
import Workouts from './Workouts.jsx';
import Library from './Library.jsx';
import Progress from './Progress.jsx';
import Weight from './Weight.jsx';
import Calculator from './Calculator.jsx';

export default function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [visits, setVisits] = useState(null);
    const [dark, setDark] = useState(document.cookie.includes('theme=dark'));
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        async function start() {
            try {
                const session = await getData('auth.php');
                setUser(session.user);
                const stats = await sendData('visits.php', 'POST', {});
                setVisits(stats.visits);
            } catch (err) {
                setError(err.message);
            }
            setLoading(false);
        }
        start();
    }, []);

    function login(account) {
        setUser(account);
        setError('');
        navigate('/');
    }

    function changeTheme() {
        setDark(!dark);
        document.cookie = 'theme=' + (dark ? 'light' : 'dark') + '; path=/; max-age=2592000; SameSite=Lax';
    }

    async function logout() {
        try {
            await sendData('auth.php?action=logout', 'POST', {});
            setUser(null);
            setError('');
            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className={dark ? 'site dark' : 'site'}>
            <header>
                <h1>FitTrack</h1>
                <div className="header-buttons">
                    <button onClick={changeTheme} aria-pressed={dark}>{dark ? 'Light mode' : 'Dark mode'}</button>
                    {user && <button onClick={logout}>Log out</button>}
                </div>
            </header>
            {user && <nav aria-label="Main navigation">
                <NavLink to="/" end>Dashboard</NavLink>
                <NavLink to="/workouts">Workouts</NavLink>
                <NavLink to="/exercises">Exercises</NavLink>
                <NavLink to="/progress">Progress</NavLink>
                <NavLink to="/weight">Weight</NavLink>
                <NavLink to="/calculator">Calculator</NavLink>
            </nav>}
            <main>
                {error && <div role="alert" className="error"><p>{error}</p><button onClick={() => window.location.reload()}>Retry</button></div>}
                {loading ? <p role="status">Loading...</p> : !user ? <Auth onLogin={login} /> :
                    <Routes>
                        <Route path="/" element={<Dashboard user={user} />} />
                        <Route path="/workouts" element={<Workouts />} />
                        <Route path="/exercises" element={<Library />} />
                        <Route path="/progress" element={<Progress />} />
                        <Route path="/weight" element={<Weight />} />
                        <Route path="/calculator" element={<Calculator />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                }
            </main>
            <footer>FitTrack | CPIT-405 Web Applications | Site opens: {visits === null ? 'Unavailable' : visits}</footer>
        </div>
    );
}
