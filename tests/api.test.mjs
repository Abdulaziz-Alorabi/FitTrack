import test from 'node:test';
import assert from 'node:assert/strict';
import { getData, sendData } from '../src/api.js';

test('GET reads JSON and uses the relative endpoint', async () => {
    globalThis.fetch = async (url) => {
        assert.equal(url, './api/auth.php');
        return new Response('{"user":null}', {headers: {'Content-Type':'application/json'}});
    };
    assert.deepEqual(await getData('auth.php'), {user:null});
});

test('HTML response is rejected before JSON parsing', async () => {
    globalThis.fetch = async () => new Response('<!doctype html>', {headers:{'Content-Type':'text/html'}});
    await assert.rejects(getData('auth.php'), /Expected JSON/);
});

test('HTTP JSON errors are reported', async () => {
    globalThis.fetch = async () => new Response('{"error":"Please log in first."}', {status:401,headers:{'Content-Type':'application/json'}});
    await assert.rejects(getData('workouts.php'), /Please log in first/);
});

test('PUT sends JSON body and method', async () => {
    globalThis.fetch = async (url, options) => {
        assert.equal(url,'./api/workouts.php');
        assert.equal(options.method,'PUT');
        assert.equal(options.headers['Content-Type'],'application/json');
        assert.deepEqual(JSON.parse(options.body),{id:1,sets:4});
        return new Response('{"message":"Saved."}',{headers:{'Content-Type':'application/json'}});
    };
    assert.deepEqual(await sendData('workouts.php','PUT',{id:1,sets:4}),{message:'Saved.'});
});
