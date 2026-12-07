// Versão TypeScript de src/legado/vagas.js (RF03: migração de JavaScript para TypeScript).

/** Tupla: posição 0 = vagas restantes, posição 1 = percentual de ocupação. */
export type ResumoVagas = [restantes: number, ocupacao: number];

export const LIMITE_ULTIMAS_VAGAS = 5;

/** `inscritosLocais` é opcional: inscrições feitas neste navegador e ainda não contadas pela API. */
export function calcularVagas(
  vagas: number,
  inscritos: number,
  inscritosLocais?: number,
): ResumoVagas {
  const ocupadas = inscritos + (inscritosLocais ?? 0);
  const restantes = Math.max(vagas - ocupadas, 0);
  // Evento sem vagas cadastradas é tratado como lotado (evita divisão por zero).
  const ocupacao = vagas > 0 ? Math.min(Math.round((ocupadas / vagas) * 100), 100) : 100;
  return [restantes, ocupacao];
}

export function textoVagas(restantes: number, sufixo = 'vagas'): string {
  return restantes <= 0 ? 'Esgotado' : `${restantes} ${sufixo}`;
}

export const ordenarPorData = <T extends { data: string }>(lista: readonly T[]): T[] =>
  [...lista].sort((a, b) => new Date(a.data).getTime() - new Date(b.data).getTime());
