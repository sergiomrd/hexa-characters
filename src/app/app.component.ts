import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from "@angular/core";
import { NavigationEnd, Router, RouterOutlet } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { TranslateService } from "@ngx-translate/core";
import { filter } from "rxjs";
import { LocalStorage } from "./shared/presentation/storages/local.storage";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, TranslateModule],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class AppComponent implements OnInit {
  translate = inject(TranslateService);
  localStorage = inject(LocalStorage);

  title = "RPG Characters";
  router = inject(Router);
  canGoBack = signal<boolean>(false);

  constructor() {
    this.initTranslations();
  }


  ngOnInit(): void {
    this.checkNavigation();
  }

  checkNavigation() {
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd)
    ).subscribe((event) => {
        this.canGoBack.set(event.url.includes("/detail"));
    });
  }

  /**
   * This should be in a shared service dedicated to initializations
   */
  initTranslations() {
    const storedLanguage = this.localStorage.load<string>("language") || "en";
    this.translate.addLangs(["en", "es"]);
    this.translate.setFallbackLang("en");
    this.translate.use(storedLanguage);
  }

  /**
   * This should be in a shared service dedicated to translations
   */
  setLanguage(language: string) {
    this.localStorage.save("language", language);
    this.translate.use(language);
  }

  goBack(): void {
    this.router.navigate(["/characters-home/list"]);
  }
}
