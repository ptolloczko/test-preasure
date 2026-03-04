import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter([
      { path: '', redirectTo: 'blood-pressure', pathMatch: 'full' },
      {
        path: 'blood-pressure',
        loadComponent: () =>
          import('./features/blood-pressure/blood-pressure').then((m) => m.BloodPressurePage),
      },
    ]),
  ],
};
