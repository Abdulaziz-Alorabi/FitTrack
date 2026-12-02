import React, { useState, useEffect } from 'react';
import { getData } from './api.js';
import { days } from './data.js';

function Stat({ title, value }) {
    return <div className="panel stat"><p>{title}</p><h2>{value}</h2></div>;
}

export default function Dashboard({ user }) {
    const [workouts, setWorkouts] = useState([]);
    const [logs, setLogs] = useState([]);
    const [weights, setWeights] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        async function load() {
            try {
                setWorkouts(await getData('workouts.php'));
                setLogs(await getData('logs.php'));
                setWeights(await getData('weights.php'));
            } catch (err) {
                setError(err.message);
            }
        }
        load();
    }, []);

    const day = days[new Date().getDay()];
    const todayWorkouts = workouts.filter(item => item.day === day);
    const sortedWeights = [...weights].sort((a, b) => b.date.localeCompare(a.date));
    return <>
        <h2>Welcome, {user.name}!</h2>
        <p>Here is your fitness overview.</p>
        <p className="error" role="alert">{error}</p>
        <div className="cards">
            <Stat title="Planned exercises" value={workouts.length} />
            <Stat title="Training records" value={logs.length} />
            <Stat title="Latest body weight" value={sortedWeights.length ? sortedWeights[0].weight + ' kg' : 'Not recorded'} />
        </div>
        <section className="panel">
            <h3>Today's plan — {day}</h3>
            {todayWorkouts.length === 0 && <p>No exercises planned for today.</p>}
            {todayWorkouts.map(item => <p key={item.id}>{item.name}: {item.exercise} — {item.sets} sets × {item.reps} reps</p>)}
        </section>
    </>;
}
