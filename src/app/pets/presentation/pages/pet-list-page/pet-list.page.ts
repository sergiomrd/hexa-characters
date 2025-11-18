import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from "@angular/core";
import { Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { PetCardComponent } from "../../components/pet-card/pet-card.component";
import { PetFiltersComponent } from "../../components/pet-filters/pet-filters.component";
import { PetBrowserStore } from "../../state/pet-browser.store";

@Component({
  selector: "app-pet-list-page",
  templateUrl: "./pet-list.page.html",
  styleUrl: "./pet-list.page.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [PetCardComponent, PetFiltersComponent, TranslateModule],
})
export class PetListPage implements OnInit {
  petBrowserStore = inject(PetBrowserStore);
  router = inject(Router);
  canShowPetOfTheDay = signal<boolean>(false);

  viewModel = computed(() => this.petBrowserStore.vmList());

  ngOnInit(): void {
    this.loadAllPets();
  }

  loadAllPets(): void {
    this.petBrowserStore.listPets();
  }

  loadPetOfTheDay(): void {
    this.petBrowserStore.loadPetOfTheDay();
  }

  loadMorePets(): void {
    this.petBrowserStore.loadMorePets();
  }

  navigateToDetail(id: number): void {
    this.router.navigate(['/pets-home/detail', id]);
  }
}
