// src/legado/vagas.js
function calcularVagas(vagas, inscritos) {
  var restantes = vagas - inscritos;
  var ocupacao = Math.round((inscritos / vagas) * 100);
  return [restantes, ocupacao];
}

function textoVagas(restantes, sufixo) {
  if (sufixo === undefined) sufixo = 'vagas';
  return restantes <= 0 ? 'Esgotado' : restantes + ' ' + sufixo;
}

var ordenarPorData = function (lista) {
  return lista.slice().sort(function (a, b) {
    return new Date(a.data) - new Date(b.data);
  });
};
