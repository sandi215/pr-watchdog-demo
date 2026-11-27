'use strict';
// Login helper for the demo app.
async function login(username, password) {
  const res = await fetch('https://api.example.com/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  return data;
}

module.exports = { login };
