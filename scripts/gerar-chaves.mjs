// Cria src/environments/chaves.ts (ignorado pelo Git) caso ele ainda não exista.
// Em produção (Netlify), a chave vem da variável de ambiente RAPIDAPI_KEY.
import { existsSync, writeFileSync } from 'node:fs';

const destino = 'src/environments/chaves.ts';
const chave = process.env['RAPIDAPI_KEY'] ?? '';

if (chave || !existsSync(destino)) {
  writeFileSync(destino, `export const chaves = { rapidApi: ${JSON.stringify(chave)} };\n`);
  console.log(`${destino} gerado (${chave ? 'com' : 'sem'} chave).`);
}
