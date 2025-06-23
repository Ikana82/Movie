import React from 'react'

const TODOS_SERVER_URL = 'https://jsonplaceholder.typicode.com';

const users = axios.create({
  baseURL: TODOS_SERVER_URL,
});


export default users