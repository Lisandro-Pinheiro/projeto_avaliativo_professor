import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '@shared/components/page-header/page-header';

@Component({
  selector: 'app-acesso-negado',
  imports: [RouterLink, PageHeader],
  template: `
    <app-page-header titulo="Acesso negado" />
    <p>Seu perfil não tem permissão para ver esta página.</p>
    <p><a routerLink="/eventos">Voltar para os eventos</a></p>
  `,
})
export class AcessoNegado {}
