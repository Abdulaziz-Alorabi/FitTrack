import React, { useState } from 'react';
import { exercises } from './data.js';

export default function Library() {
    const [search, setSearch] = useState('');
    const [muscle, setMuscle] = useState('All');
    const results = exercises.filter(exercise => {
        const matchesName = exercise[0].toLowerCase().includes(search.toLowerCase());
        const matchesMuscle = muscle === 'All' || exercise[1] === muscle;
        return matchesName && matchesMuscle;
    });
    function handleKeyDown(event) {
        if (event.key === 'Escape') {
            setSearch('');
        }
    }
    return <>
        <h2>Exercise library</h2>
        <section className="panel filters">
            <label>Search<input placeholder="Exercise name" onKeyDown={handleKeyDown} aria-describedby="search-help" value={search} onChange={e => setSearch(e.target.value)} /></label>
            <label>Muscle group<select value={muscle} onChange={e => setMuscle(e.target.value)}>
                {['All', 'Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core'].map(item => <option key={item}>{item}</option>)}
            </select></label>
        </section>
        <p id="search-help">Press Escape in the search field to clear it.</p>
        <p role="status">{results.length} exercises found</p>
        <div className="cards">
            {results.map(exercise => <article className="panel exercise" key={exercise[0]}>
                <h3>{exercise[0]}</h3><p><strong>{exercise[1]}</strong> · {exercise[2]}</p><p>{exercise[3]}</p>
            </article>)}
        </div>
    </>;
}
