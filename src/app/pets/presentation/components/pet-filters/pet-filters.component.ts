import { ChangeDetectionStrategy, Component, computed, inject } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { PetSortStats } from "../../../shared/application/interfaces/pet-sort.interface";
import { Sort } from "../../../domain/value-objects/sort.vo";
import { PetBrowserStore } from "../../state/pet-browser.store";
import { PetChipComponent } from "../pet-chip/pet-chip.component";

@Component({
  selector: "app-pet-filters",
  imports: [PetChipComponent, TranslateModule],
  templateUrl: "./pet-filters.component.html",
  styleUrl: "./pet-filters.component.scss",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PetFiltersComponent {
  petBrowserStore = inject(PetBrowserStore);

  petSort = PetSortStats;

  selectedSort = computed(() => this.petBrowserStore.vmList().sort?.by || null);

  setSelectedSort(sort: PetSortStats): void {
    if (this.selectedSort() === sort) {
      this.petBrowserStore.setSort(null);
      return;
    }
    this.petBrowserStore.setSort(new Sort(sort));
  }
}
