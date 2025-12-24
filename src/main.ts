import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { App } from './app/app';
import { routes } from './app/app.routes';
import { authInterceptor } from './app/auth.interceptor';

// Charts imports
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),

    //  HttpClient + Interceptor registered here
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),

    //  Forms only
    importProvidersFrom(FormsModule)
  ]
});