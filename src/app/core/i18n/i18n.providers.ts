import { EnvironmentProviders, importProvidersFrom, makeEnvironmentProviders } from "@angular/core";
import { TranslateModule, TranslateLoader } from "@ngx-translate/core";
import { TRANSLATE_HTTP_LOADER_CONFIG, TranslateHttpLoaderConfig } from "@ngx-translate/http-loader";
import { httpLoaderFactory } from "./http-loader.factory";


export function provideI18n(): EnvironmentProviders {
    const loaderConfig: Partial<TranslateHttpLoaderConfig> = {
      prefix: '/assets/i18n/',
      suffix: '.json',
    };

    return makeEnvironmentProviders([
      importProvidersFrom(
        TranslateModule.forRoot({
          defaultLanguage: 'en',
          loader: {
            provide: TranslateLoader,
            useFactory: httpLoaderFactory,
          },
        })
      ),
      {
        provide: TRANSLATE_HTTP_LOADER_CONFIG,
        useValue: loaderConfig,
      },
    ]);
  }