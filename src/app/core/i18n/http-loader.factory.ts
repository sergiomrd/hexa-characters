import { TranslateHttpLoader } from '@ngx-translate/http-loader';

export function httpLoaderFactory() {
  return new TranslateHttpLoader();
}