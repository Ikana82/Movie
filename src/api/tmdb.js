import axios from 'axios';

const TMDB_SERVER_URL = 'https://api.themoviedb.org/3';

const tmdb = axios.create({
  baseURL: TMDB_SERVER_URL,
  headers: {
    accept: 'application/json',
    Authorization:
      'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxYjRlZWQzMzZiMzQyZjI1NjczZWY5OTY4NDg2MTY1YyIsIm5iZiI6MTc1MDY0NDg3MS4zNDIwMDAyLCJzdWIiOiI2ODU4Yjg4NzU4YzJlYmU4ODEzOTkwODMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.b05qpHqp8H5XVGVnAW9UkN1ukw0OEV3v4fM4JENQv0Y',
  },
});

export default tmdb;
