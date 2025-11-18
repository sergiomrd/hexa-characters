import { ApplicationConfig, provideZoneChangeDetection } from "@angular/core";
import { provideRouter } from "@angular/router";

import { provideHttpClient } from "@angular/common/http";
import { routes } from "./app.routes";
import { provideI18n } from "./core/i18n/i18n.providers";
import { LocalStorage } from "./shared/presentation/storages/local.storage";

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideI18n(),
    LocalStorage,
  ],
};