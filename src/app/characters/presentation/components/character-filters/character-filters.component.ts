import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { CharacterSortStats } from "../../../shared/application/interfaces/character-sort.interface";
import { Sort } from "../../../domain/value-objects/sort.vo";
import { CharacterBrowserStore } from "../../state/character-browser.store";
import { CharacterChipComponent } from "../character-chip/character-chip.component";

@Component({
  selector: "app-character-filters",
  imports: [CharacterChipComponent, TranslateModule],
  templateUrl: "./character-filters.component.html",
  styleUrl: "./character-filters.component.scss",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterFiltersComponent {
  characterBrowserStore = inject(CharacterBrowserStore);

  characterSort = CharacterSortStats;

  selectedSort = computed(() => this.characterBrowserStore.vmList().sort?.by || null);

  setSelectedSort(sort: CharacterSortStats): void {
    if (this.selectedSort() === sort) {
      this.characterBrowserStore.setSort(null);
      return;
    }
    this.characterBrowserStore.setSort(new Sort(sort));
  }
}

