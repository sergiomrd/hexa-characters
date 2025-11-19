import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { HexaCharacterSortStats } from "../../../shared/application/interfaces/hexa-character-sort.interface";
import { Sort } from "../../../domain/value-objects/sort.vo";
import { HexaCharacterBrowserStore } from "../../state/hexa-character-browser.store";
import { HexaCharacterChipComponent } from "../hexa-character-chip/hexa-character-chip.component";

@Component({
  selector: "app-pet-filters",
  imports: [HexaCharacterChipComponent, TranslateModule],
  templateUrl: "./pet-filters.component.html",
  styleUrl: "./pet-filters.component.scss",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HexaCharacterFiltersComponent {
  hexaCharacterBrowserStore = inject(HexaCharacterBrowserStore);

  hexaCharacterSort = HexaCharacterSortStats;

  selectedSort = computed(() => this.hexaCharacterBrowserStore.vmList().sort?.by || null);

  setSelectedSort(sort: HexaCharacterSortStats): void {
    if (this.selectedSort() === sort) {
      this.hexaCharacterBrowserStore.setSort(null);
      return;
    }
    this.hexaCharacterBrowserStore.setSort(new Sort(sort));
  }
}
