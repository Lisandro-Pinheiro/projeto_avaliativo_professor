// Configuração global da aplicação (providers).
import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localePt from '@angular/common/locales/pt';
import {
  ApplicationConfig,
  DEFAULT_CURRENCY_CODE,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  PreloadAllModules,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
} from '@angular/router';
import { authInterceptor } from '@core/auth/auth-interceptor';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { persistir, restaurar } from '@core/state/inscricoes.effects';
import { inscricoesFeature } from '@core/state/inscricoes.feature';
import { environment } from '@env/environment';
import { provideNgxMask } from 'ngx-mask';
import { routes } from './app.routes';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withPreloading(PreloadAllModules)),
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'BRL' },
    provideHttpClient(withInterceptors([authInterceptor])),
    provideNgxMask(),
    provideStore(),
    provideState(inscricoesFeature),
    provideEffects({ restaurar, persistir }),
    provideStoreDevtools({ maxAge: 25, logOnly: environment.production }),
  ],
};
