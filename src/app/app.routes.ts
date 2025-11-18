import { Routes } from "@angular/router";
import { provideCharactersFeature } from "./characters/application/providers/characters-feature.providers";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "characters-home",
    pathMatch: "full",
  },
  {
    path: "characters-home",
    providers: [provideCharactersFeature()],
    children: [
      {
        path: "",
        redirectTo: "list",
        pathMatch: "full",
      },
      {
        path: "list",
        loadComponent: () =>
          import("./characters/presentation/pages/character-list-page/character-list.page").then(
            (m) => m.CharacterListPage
          ),
      },
      {
        path: "detail/:id",
        loadComponent: () =>
          import("./characters/presentation/pages/character-detail-page/character-detail.page").then(
            (m) => m.CharacterDetailPage
          ),
      },
    ],
  },
  {
    path: "**",
    redirectTo: "characters-home",
  },
];
