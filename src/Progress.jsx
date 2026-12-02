import React, { useState, useEffect } from 'react';
import { getData, sendData } from './api.js';
import { today, exercises } from './data.js';

export default function Progress() {
    const [records, setRecords] = useState([]);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState('');
    const [exercise, setExercise] = useState('Bench Press');
    const [date, setDate] = useState(today());
    const [weight, setWeight] = useState('');
    const [sets, setSets] = useState('3');
    const [reps, setReps] = useState('10');
    const [selected, setSelected] = useState('Bench Press');
    const history = records.filter(item => item.exercise === selected).sort((a, b) => a.date.localeCompare(b.date));
    let maxWeight = 1;
    for (const item of history) {
        maxWeight = Math.max(maxWeight, Number(item.weight));
    }

    async function loadRecords() {
        try {
            const result = await getData('logs.php');
            setRecords(result);
        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {
        loadRecords();
    }, []);

    function clearForm() {
        setEditId(null);
        setExercise('Bench Press');
        setDate(today());
        setWeight('');
        setSets('3');
        setReps('10');
    }

    async function saveRecord(event) {
        event.preventDefault();
        setError('');
        const values = { id: editId, exercise: exercise, date: date, weight: weight, sets: sets, reps: reps };
        let method = 'POST';
        if (editId !== null) {
            method = 'PUT';
        }
        try {
            await sendData('logs.php', method, values);
            clearForm();
            await loadRecords();
        } catch (err) {
            setError(err.message);
        }
    }

    function editRecord(item) {
        setEditId(item.id);
        setExercise(item.exercise);
        setDate(item.date);
        setWeight(item.weight);
        setSets(item.sets);
        setReps(item.reps);
    }

    async function deleteRecord(id) {
        if (!window.confirm('Delete this record?')) {
            return;
        }
        try {
            setError('');
            await sendData('logs.php', 'DELETE', { id: id });
            if (editId === id) {
                clearForm();
            }
            await loadRecords();
        } catch (err) {
            setError(err.message);
        }
    }

    return <>
        <h2>Strength progress</h2>
        <section className="panel">
            <h3>{editId === null ? 'Add record' : 'Edit record'}</h3>
            <form className="record-form" onSubmit={saveRecord}>
                <label>Exercise<select value={exercise} onChange={e => setExercise(e.target.value)}>{exercises.map(exercise => <option key={exercise[0]}>{exercise[0]}</option>)}</select></label>
                <label>Date<input required type="date" max={today()} value={date} onChange={e => setDate(e.target.value)} /></label>
                <label>Weight (kg)<input required type="number" min="0" max="1000" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} /></label>
                <label>Sets<input required type="number" min="1" max="30" value={sets} onChange={e => setSets(e.target.value)} /></label>
                <label>Reps<input required type="number" min="1" max="300" value={reps} onChange={e => setReps(e.target.value)} /></label>
                <div className="actions"><button type="submit">{editId === null ? 'Add' : 'Save changes'}</button>
                {editId !== null && <button type="button" className="secondary" onClick={clearForm}>Cancel</button>}</div>
            </form>
            <p className="error" role="alert">{error}</p>
        </section>
        <section className="panel">
            <h3>Saved records ({records.length})</h3>
            {records.length === 0 ? <p>No records yet.</p> : <div className="table-wrap"><table>
                <thead><tr><th scope="col">Exercise</th><th scope="col">Date</th><th scope="col">Weight (kg)</th><th scope="col">Sets</th><th scope="col">Reps</th><th scope="col">Actions</th></tr></thead>
                <tbody>{records.map(item => <tr key={item.id}>
                    <td>{item.exercise}</td><td>{item.date}</td><td>{item.weight}</td><td>{item.sets}</td><td>{item.reps}</td>
                    <td><button className="secondary" aria-label={"Edit record " + item.id} onClick={() => editRecord(item)}>Edit</button> <button className="danger" aria-label={"Delete record " + item.id} onClick={() => deleteRecord(item.id)}>Delete</button></td>
                </tr>)}</tbody>
            </table></div>}
        </section>
        <section className="panel">
            <h3>Exercise weight history</h3>
            <label>Exercise<select value={selected} onChange={e => setSelected(e.target.value)}>
                {exercises.map(exercise => <option key={exercise[0]}>{exercise[0]}</option>)}
            </select></label>
            {history.length === 0 && <p>No records for this exercise yet.</p>}
            {history.map(item => <div className="chart-row" key={item.id}>
                <span>{item.date}</span><div className="bar-track"><div className="bar" style={{width: (item.weight / maxWeight * 100) + '%'}}></div></div><span>{item.weight} kg</span>
            </div>)}
        </section>
    </>;
}
