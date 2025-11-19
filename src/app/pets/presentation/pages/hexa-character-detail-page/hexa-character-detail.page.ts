import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { HexaCharacterWidgetComponent } from "../../components/hexa-character-widget/hexa-character-widget.component";
import { HexaCharacterDetailStore } from "../../state/hexa-character-detail.store";

@Component({
  selector: "app-pet-detail",
  imports: [HexaCharacterWidgetComponent, TranslateModule],
  templateUrl: "./pet-detail.page.html",
  styleUrl: "./pet-detail.page.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class HexaCharacterDetailPage implements OnInit {
  hexaCharacterDetailStore = inject(HexaCharacterDetailStore);
  router = inject(Router);
  route = inject(ActivatedRoute);

  viewModel = computed(() => this.hexaCharacterDetailStore.vmDetail());

  ngOnInit(): void {
    this.loadHexaCharacterById();
  }

  loadHexaCharacterById(): void {
    const id = this.route.snapshot.params['id'];
    this.hexaCharacterDetailStore.loadHexaCharacterById(id);
  }
}
