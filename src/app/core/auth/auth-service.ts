// Autenticação com JWT (API DummyJSON). Estado em signals; a senha nunca é guardada.
import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, map, switchMap, tap, throwError } from 'rxjs';
import { environment } from '@env/environment';
import { Credenciais, Usuario } from '@shared/models/usuario';
import { tokenExpirado } from './token';

export const CHAVE_SESSAO = 'techagenda.sessao';

interface Sessao {
  token: string;
  usuario: Usuario;
}

interface UsuarioApi {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly sessao = signal<Sessao | null>(lerSessao());
  private readonly tokenEmUso = signal<string | null>(this.sessao()?.token ?? null);

  readonly token = this.tokenEmUso.asReadonly();
  readonly usuario = computed(() => this.sessao()?.usuario ?? null);
  readonly estaLogado = computed(() => this.usuario() !== null);
  readonly ehAdmin = computed(() => this.usuario()?.perfil === 'admin');

  login(credenciais: Credenciais): Observable<Usuario> {
    return this.http
      .post<{ accessToken: string }>(`${environment.apiAuth}/login`, credenciais)
      .pipe(
        tap(({ accessToken }) => this.tokenEmUso.set(accessToken)),
        // O interceptor envia o token nesta segunda chamada.
        switchMap(() => this.http.get<UsuarioApi>(`${environment.apiAuth}/me`)),
        map(paraUsuario),
        tap((usuario) => this.salvar({ token: this.tokenEmUso()!, usuario })),
        catchError((erro) => {
          this.limpar(); // não deixa token "órfão" se algo falhar no meio
          const mensagem =
            erro.status === 400 ? 'Usuário ou senha inválidos.' : 'Não foi possível entrar.';
          return throwError(() => new Error(mensagem));
        }),
      );
  }

  logout(): void {
    this.limpar();
    this.router.navigateByUrl('/login');
  }

  private salvar(sessao: Sessao): void {
    this.sessao.set(sessao);
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao));
  }

  private limpar(): void {
    this.sessao.set(null);
    this.tokenEmUso.set(null);
    localStorage.removeItem(CHAVE_SESSAO);
  }
}

function lerSessao(): Sessao | null {
  try {
    const sessao = JSON.parse(localStorage.getItem(CHAVE_SESSAO) ?? 'null') as Sessao | null;
    return sessao && !tokenExpirado(sessao.token) ? sessao : null;
  } catch {
    return null;
  }
}

/** Adapter: formato da DummyJSON -> formato da aplicação. */
function paraUsuario(api: UsuarioApi): Usuario {
  return {
    id: api.id,
    nome: `${api.firstName} ${api.lastName}`,
    email: api.email,
    perfil: api.role === 'admin' ? 'admin' : 'aluno',
  };
}
