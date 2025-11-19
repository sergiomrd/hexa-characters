import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from "@angular/core";
import { Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { HexaCharacterCardComponent } from "../../components/hexa-character-card/hexa-character-card.component";
import { HexaCharacterFiltersComponent } from "../../components/hexa-character-filters/hexa-character-filters.component";
import { HexaCharacterBrowserStore } from "../../state/hexa-character-browser.store";

@Component({
  selector: "app-pet-list-page",
  templateUrl: "./pet-list.page.html",
  styleUrl: "./pet-list.page.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [HexaCharacterCardComponent, HexaCharacterFiltersComponent, TranslateModule],
})
export class HexaCharacterListPage implements OnInit {
  hexaCharacterBrowserStore = inject(HexaCharacterBrowserStore);
  router = inject(Router);
  canShowHexaCharacterOfTheDay = signal<boolean>(false);

  viewModel = computed(() => this.hexaCharacterBrowserStore.vmList());

  ngOnInit(): void {
    this.loadAllHexaCharacters();
  }

  loadAllHexaCharacters(): void {
    this.hexaCharacterBrowserStore.listHexaCharacters();
  }

  loadHexaCharacterOfTheDay(): void {
    this.hexaCharacterBrowserStore.loadHexaCharacterOfTheDay();
  }

  loadMoreHexaCharacters(): void {
    this.hexaCharacterBrowserStore.loadMoreHexaCharacters();
  }

  navigateToDetail(id: number): void {
    this.router.navigate(['/hexa-characters-home/detail', id]);
  }
}
