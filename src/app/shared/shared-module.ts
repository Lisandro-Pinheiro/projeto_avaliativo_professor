// Módulo compartilhado: reexporta o que várias features usam.
// Os componentes são standalone; o módulo é só um "atalho" de importação.
import { NgModule } from '@angular/core';
import { CardEvento } from './components/card-evento/card-evento';
import { EstadoTela } from './components/estado-tela/estado-tela';
import { PageHeader } from './components/page-header/page-header';
import { DestaqueVagas } from './directives/destaque-vagas';
import { PrecoOuGratisPipe } from './pipes/preco-ou-gratis-pipe';

const COMPARTILHADOS = [CardEvento, EstadoTela, PageHeader, DestaqueVagas, PrecoOuGratisPipe];

@NgModule({ imports: COMPARTILHADOS, exports: COMPARTILHADOS })
export class SharedModule {}
