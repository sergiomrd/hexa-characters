import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { PetWidgetComponent } from "../../components/pet-widget/pet-widget.component";
import { PetDetailStore } from "../../state/pet-detail.store";

@Component({
  selector: "app-pet-detail",
  imports: [PetWidgetComponent, TranslateModule],
  templateUrl: "./pet-detail.page.html",
  styleUrl: "./pet-detail.page.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class PetDetailPage implements OnInit {
  petDetailStore = inject(PetDetailStore);
  router = inject(Router);
  route = inject(ActivatedRoute);

  viewModel = computed(() => this.petDetailStore.vmDetail());

  ngOnInit(): void {
    this.loadPetById();
  }

  loadPetById(): void {
    const id = this.route.snapshot.params['id'];
    this.petDetailStore.loadPetById(id);
  }
}
