// Check the response before reading JSON.
async function readResponse(response) {
    const type = response.headers.get('content-type') || '';
    if (!type.includes('application/json')) {
        throw new Error('Expected JSON (HTTP ' + response.status + '). Check PHP, port 8081 and the project folder.');
    }
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || 'Request failed (HTTP ' + response.status + ').');
    }
    return data;
}

export async function getData(file) {
    const response = await fetch('./api/' + file);
    return await readResponse(response);
}

export async function sendData(file, method, values) {
    const response = await fetch('./api/' + file, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
    });
    return await readResponse(response);
}
