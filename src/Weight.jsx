import React, { useState, useEffect } from 'react';
import { getData, sendData } from './api.js';
import { today } from './data.js';

export default function Weight() {
    const [records, setRecords] = useState([]);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState('');
    const [date, setDate] = useState(today());
    const [weight, setWeight] = useState('');
    const history = [...records].sort((a, b) => a.date.localeCompare(b.date));
    let maxWeight = 1;
    for (const item of history) {
        maxWeight = Math.max(maxWeight, Number(item.weight));
    }

    async function loadRecords() {
        try {
            const result = await getData('weights.php');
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
        setDate(today());
        setWeight('');
    }

    async function saveRecord(event) {
        event.preventDefault();
        setError('');
        const values = { id: editId, date: date, weight: weight };
        let method = 'POST';
        if (editId !== null) {
            method = 'PUT';
        }
        try {
            await sendData('weights.php', method, values);
            clearForm();
            await loadRecords();
        } catch (err) {
            setError(err.message);
        }
    }

    function editRecord(item) {
        setEditId(item.id);
        setDate(item.date);
        setWeight(item.weight);
    }

    async function deleteRecord(id) {
        if (!window.confirm('Delete this record?')) {
            return;
        }
        try {
            setError('');
            await sendData('weights.php', 'DELETE', { id: id });
            if (editId === id) {
                clearForm();
            }
            await loadRecords();
        } catch (err) {
            setError(err.message);
        }
    }

    return <>
        <h2>Body weight tracker</h2>
        <section className="panel">
            <h3>{editId === null ? 'Add record' : 'Edit record'}</h3>
            <form className="record-form" onSubmit={saveRecord}>
                <label>Date<input required type="date" max={today()} value={date} onChange={e => setDate(e.target.value)} /></label>
                <label>Body weight (kg)<input required type="number" min="20" max="350" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} /></label>
                <div className="actions"><button type="submit">{editId === null ? 'Add' : 'Save changes'}</button>
                {editId !== null && <button type="button" className="secondary" onClick={clearForm}>Cancel</button>}</div>
            </form>
            <p className="error" role="alert">{error}</p>
        </section>
        <section className="panel">
            <h3>Saved records ({records.length})</h3>
            {records.length === 0 ? <p>No records yet.</p> : <div className="table-wrap"><table>
                <thead><tr><th scope="col">Date</th><th scope="col">Body weight (kg)</th><th scope="col">Actions</th></tr></thead>
                <tbody>{records.map(item => <tr key={item.id}>
                    <td>{item.date}</td><td>{item.weight}</td>
                    <td><button className="secondary" aria-label={"Edit record " + item.id} onClick={() => editRecord(item)}>Edit</button> <button className="danger" aria-label={"Delete record " + item.id} onClick={() => deleteRecord(item.id)}>Delete</button></td>
                </tr>)}</tbody>
            </table></div>}
        </section>
        <section className="panel">
            <h3>Weight history</h3>
            {history.length === 0 && <p>No weight entries yet.</p>}
            {history.map(item => <div className="chart-row" key={item.id}>
                <span>{item.date}</span><div className="bar-track"><div className="bar" style={{width: (item.weight / maxWeight * 100) + '%'}}></div></div><span>{item.weight} kg</span>
            </div>)}
        </section>
    </>;
}
