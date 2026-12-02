import React, { useState } from 'react';

export default function Calculator() {
    const [sex, setSex] = useState('male');
    const [age, setAge] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [activity, setActivity] = useState('1.2');
    const [goal, setGoal] = useState('0');
    const [result, setResult] = useState(null);

    function calculate(event) {
        event.preventDefault();
        let bmr = 10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age);
        if (sex === 'male') {
            bmr = bmr + 5;
        } else {
            bmr = bmr - 161;
        }
        const maintenance = bmr * Number(activity);
        const target = maintenance + Number(goal);
        setResult({ bmr: Math.round(bmr), maintenance: Math.round(maintenance), target: Math.round(target) });
    }

    return <>
        <h2>Calorie calculator</h2>
        <section className="panel">
            <p>Estimate daily energy needs for adults using the Mifflin–St Jeor equation.</p>
            <form className="record-form" onSubmit={calculate}>
                <label>Sex<select value={sex} onChange={e => setSex(e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></label>
                <label>Age<input type="number" required min="18" max="100" value={age} onChange={e => setAge(e.target.value)} /></label>
                <label>Height (cm)<input type="number" required min="120" max="230" value={height} onChange={e => setHeight(e.target.value)} /></label>
                <label>Weight (kg)<input type="number" required min="35" max="250" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} /></label>
                <label>Activity<select value={activity} onChange={e => setActivity(e.target.value)}>
                    <option value="1.2">Sedentary</option><option value="1.375">Light</option><option value="1.55">Moderate</option><option value="1.725">Very active</option>
                </select></label>
                <label>Goal<select value={goal} onChange={e => setGoal(e.target.value)}>
                    <option value="0">Maintain</option><option value="-300">Lose weight</option><option value="300">Gain weight</option>
                </select></label>
                <button type="submit">Calculate</button>
            </form>
        </section>
        {result && <section className="panel">
            <h3>Estimated results</h3>
            <p>Basal metabolic rate: {result.bmr} kcal/day</p>
            <p>Maintenance: {result.maintenance} kcal/day</p>
            <h3>Estimated target: {result.target} kcal/day</h3>
            <p>These estimates are for educational purposes, not individual medical or nutrition advice.</p>
        </section>}
    </>;
}
