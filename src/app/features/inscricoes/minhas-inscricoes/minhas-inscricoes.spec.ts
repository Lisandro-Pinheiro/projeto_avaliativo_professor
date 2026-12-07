// TESTE DE INTEGRAÇÃO: componente + Facade + Store e reducer REAIS, conferindo a tela.
import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localePt from '@angular/common/locales/pt';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Store, provideState, provideStore } from '@ngrx/store';
import { InscricoesActions } from '@core/state/inscricoes.actions';
import { inscricoesFeature } from '@core/state/inscricoes.feature';
import { INSCRICAO_FALSA } from '../../../../testing/dados-falsos';
import { entrarComo } from '../../../../testing/sessao-falsa';
import { MinhasInscricoes } from './minhas-inscricoes';

registerLocaleData(localePt);

describe('MinhasInscricoes (integração)', () => {
  let fixture: ComponentFixture<MinhasInscricoes>;
  let tela: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    entrarComo('aluno', INSCRICAO_FALSA.usuarioId);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideStore(),
        provideState(inscricoesFeature),
      ],
    });
    fixture = TestBed.createComponent(MinhasInscricoes);
    tela = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  async function inscrever(): Promise<void> {
    TestBed.inject(Store).dispatch(
      InscricoesActions.inscrever({ inscricao: INSCRICAO_FALSA, vagasRestantes: 5 }),
    );
    await fixture.whenStable();
  }

  it('sem inscrições mostra o aviso e o link para os eventos', () => {
    expect(tela.textContent).toContain('ainda não tem inscrições');
    expect(tela.querySelector('a[href="/eventos"]')).not.toBeNull();
  });

  it('com uma inscrição mostra o evento e o total', async () => {
    await inscrever();

    expect(tela.textContent).toContain('Dashboards para iniciantes');
    expect(tela.querySelector('.total')?.textContent).toContain('49,90');
  });

  it('ao cancelar remove o item e anuncia em texto', async () => {
    await inscrever();

    tela.querySelector<HTMLButtonElement>('li button')!.click();
    await fixture.whenStable();

    expect(tela.querySelectorAll('li').length).toBe(0);
    expect(tela.querySelector('[role="status"]')?.textContent).toContain(
      'Inscrição em Dashboards para iniciantes cancelada.',
    );
  });
});
