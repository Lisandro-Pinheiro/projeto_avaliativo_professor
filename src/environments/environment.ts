// PRODUÇÃO (ng build / site publicado): não existe json-server, então lemos arquivos estáticos.
export const environment = {
  production: true,
  apiEstatica: true,
  apiEventos: 'api/eventos.json',
  apiPalestrantes: 'api/palestrantes.json',
  apiAuth: 'https://dummyjson.com/auth',
  apiCep: 'https://viacep.com.br/ws',
  apiClima: 'https://weatherapi-com.p.rapidapi.com',
};
