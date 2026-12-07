// DESENVOLVIMENTO (ng serve / ng test): API simulada com json-server (npm run api).
export const environment = {
  production: false,
  apiEstatica: false,
  apiEventos: 'http://localhost:3001/eventos',
  apiPalestrantes: 'http://localhost:3001/palestrantes',
  apiAuth: 'https://dummyjson.com/auth',
  apiCep: 'https://viacep.com.br/ws',
  apiClima: 'https://weatherapi-com.p.rapidapi.com',
};
