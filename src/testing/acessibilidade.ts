// Roda o axe-core (regras da WCAG) em um pedaço da tela.
// O axe pega PARTE dos problemas: o teste manual com teclado continua obrigatório.
import axe from 'axe-core';

export async function verificarAcessibilidade(elemento: Element): Promise<void> {
  const resultado = await axe.run(elemento, {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
    },
    // Justificativa: "region" só faz sentido na página inteira, não em um componente isolado.
    rules: { region: { enabled: false } },
  });

  const problemas = resultado.violations.map(
    (v) =>
      `[${v.impact}] ${v.id}: ${v.help} -> ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`,
  );

  expect(problemas).withContext(problemas.join('\n')).toEqual([]);
}
