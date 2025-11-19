import { APP_INITIALIZER, EnvironmentProviders, importProvidersFrom, makeEnvironmentProviders } from "@angular/core";
import { TranslateLoader, TranslateModule, TranslateService, TranslationObject } from "@ngx-translate/core";
import { Observable, of } from "rxjs";

const TRANSLATIONS_EN = {
  app: {
    title: "Hexa Characters",
    description: "The site where your hexa characters are waiting for you!",
    languages: {
      en: "English",
      es: "Spanish",
    },
    buttons: {
      goBack: "Go back",
    },
    aria: {
      switchToEnglish: "Switch to English",
      switchToSpanish: "Switch to Spanish",
    },
  },
  pets: {
    list: {
      button: {
        petOfTheDay: "Pet of the day",
        loadMore: "Load more",
      },
      loading: "Loading pets...",
      loadingMore: "Loading...",
      noPetsFound: "No pets found",
      error: "Error: {{ error }}",
    },
    detail: {
      title: "Pet Detail",
      descriptionTitle: "Description",
      loading: "Loading pet...",
      noPetFound: "No pet found",
      error: "Error: {{ error }}",
      button: {
        goBack: "Go back",
      },
    },
    traits: {
      weight: "Weight",
      height: "Height",
      length: "Length",
      numberOfLives: "Number of Lives",
      health: "Health",
    },
    health: {
      values: {
        UNHEALTHY: "Unhealthy",
        HEALTHY: "Healthy",
        VERY_HEALTHY: "Very Healthy",
      },
    },
    filters: {
      title: "Filters",
      options: {
        weight: "Weight",
        height: "Height",
        length: "Length",
        name: "Name",
        kind: "Kind",
      },
    },
  },
} as const satisfies TranslationObject;

class TranslateTestingLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<TranslationObject> {
    if (lang === "en") {
      return of(TRANSLATIONS_EN);
    }
    return of({});
  }
}

function initializeTranslations(translate: TranslateService): () => void {
  return () => {
    translate.setTranslation("en", TRANSLATIONS_EN, true);
    translate.use("en");
  };
}

/**
 * Provides a lightweight translation setup for unit tests using a fake loader.
 */
export function provideI18nTesting(): EnvironmentProviders {
  return makeEnvironmentProviders([
    importProvidersFrom(
      TranslateModule.forRoot({
        fallbackLang: "en",
        loader: {
          provide: TranslateLoader,
          useClass: TranslateTestingLoader,
        },
      })
    ),
    {
      provide: APP_INITIALIZER,
      multi: true,
      deps: [TranslateService],
      useFactory: initializeTranslations,
    },
  ]);
}


