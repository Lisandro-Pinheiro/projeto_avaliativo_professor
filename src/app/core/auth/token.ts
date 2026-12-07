/** O payload do JWT é só Base64: serve para ler a expiração, não para validar assinatura. */
export function tokenExpirado(token: string): boolean {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const { exp } = JSON.parse(atob(base64)) as { exp?: number };
    return !exp || exp * 1000 < Date.now();
  } catch {
    return true; // token malformado é tratado como expirado
  }
}
