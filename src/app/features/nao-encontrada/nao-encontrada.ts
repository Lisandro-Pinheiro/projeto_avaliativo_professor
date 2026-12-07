import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';

@Component({
  selector: 'app-nao-encontrada',
  imports: [RouterLink, PageHeader],
  template: `
    <app-page-header titulo="Página não encontrada" subtitulo="Erro 404" />
    <p><a routerLink="/eventos">Ir para os eventos</a></p>
  `,
})
export class NaoEncontrada {}
