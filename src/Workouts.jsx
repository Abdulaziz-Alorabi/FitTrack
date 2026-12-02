import React, { useState, useEffect } from 'react';
import { getData, sendData } from './api.js';
import { days, exercises } from './data.js';

export default function Workouts() {
    const [records, setRecords] = useState([]);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState('');
    const [day, setDay] = useState('Sunday');
    const [name, setName] = useState('');
    const [exercise, setExercise] = useState('Bench Press');
    const [sets, setSets] = useState('3');
    const [reps, setReps] = useState('10');

    async function loadRecords() {
        try {
            const result = await getData('workouts.php');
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
        setDay('Sunday');
        setName('');
        setExercise('Bench Press');
        setSets('3');
        setReps('10');
    }

    async function saveRecord(event) {
        event.preventDefault();
        setError('');
        const values = { id: editId, day: day, name: name, exercise: exercise, sets: sets, reps: reps };
        let method = 'POST';
        if (editId !== null) {
            method = 'PUT';
        }
        try {
            await sendData('workouts.php', method, values);
            clearForm();
            await loadRecords();
        } catch (err) {
            setError(err.message);
        }
    }

    function editRecord(item) {
        setEditId(item.id);
        setDay(item.day);
        setName(item.name);
        setExercise(item.exercise);
        setSets(item.sets);
        setReps(item.reps);
    }

    async function deleteRecord(id) {
        if (!window.confirm('Delete this record?')) {
            return;
        }
        try {
            setError('');
            await sendData('workouts.php', 'DELETE', { id: id });
            if (editId === id) {
                clearForm();
            }
            await loadRecords();
        } catch (err) {
            setError(err.message);
        }
    }

    return <>
        <h2>Workout planner</h2>
        <section className="panel">
            <h3>{editId === null ? 'Add record' : 'Edit record'}</h3>
            <form className="record-form" onSubmit={saveRecord}>
                <label>Day<select value={day} onChange={e => setDay(e.target.value)}>{days.map(day => <option key={day}>{day}</option>)}</select></label>
                <label>Workout name<input required maxLength="80" value={name} onChange={e => setName(e.target.value)} /></label>
                <label>Exercise<select value={exercise} onChange={e => setExercise(e.target.value)}>{exercises.map(exercise => <option key={exercise[0]}>{exercise[0]}</option>)}</select></label>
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
                <thead><tr><th scope="col">Day</th><th scope="col">Workout name</th><th scope="col">Exercise</th><th scope="col">Sets</th><th scope="col">Reps</th><th scope="col">Actions</th></tr></thead>
                <tbody>{records.map(item => <tr key={item.id}>
                    <td>{item.day}</td><td>{item.name}</td><td>{item.exercise}</td><td>{item.sets}</td><td>{item.reps}</td>
                    <td><button className="secondary" aria-label={"Edit record " + item.id} onClick={() => editRecord(item)}>Edit</button> <button className="danger" aria-label={"Delete record " + item.id} onClick={() => deleteRecord(item.id)}>Delete</button></td>
                </tr>)}</tbody>
            </table></div>}
        </section>
    </>;
}
