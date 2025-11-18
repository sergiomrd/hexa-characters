import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from "@angular/core";
import { Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { CharacterCardComponent } from "../../components/character-card/character-card.component";
import { CharacterFiltersComponent } from "../../components/character-filters/character-filters.component";
import { CharacterBrowserStore } from "../../state/character-browser.store";

@Component({
  selector: "app-character-list-page",
  templateUrl: "./character-list.page.html",
  styleUrl: "./character-list.page.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CharacterCardComponent, CharacterFiltersComponent, TranslateModule],
})
export class CharacterListPage implements OnInit {
  characterBrowserStore = inject(CharacterBrowserStore);
  router = inject(Router);
  canShowCharacterOfTheDay = signal<boolean>(false);

  viewModel = computed(() => this.characterBrowserStore.vmList());

  ngOnInit(): void {
    this.loadAllCharacters();
  }

  loadAllCharacters(): void {
    this.characterBrowserStore.listCharacters();
  }

  loadCharacterOfTheDay(): void {
    this.characterBrowserStore.loadCharacterOfTheDay();
  }

  loadMoreCharacters(): void {
    this.characterBrowserStore.loadMoreCharacters();
  }

  navigateToDetail(id: number): void {
    this.router.navigate(['/characters-home/detail', id]);
  }
}

