import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { CharacterDetailStore } from "../../state/character-detail.store";
import { CharacterWidgetComponent } from "../../components/character-widget/character-widget.component";

@Component({
  selector: "app-character-detail-page",
  templateUrl: "./character-detail.page.html",
  styleUrl: "./character-detail.page.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CharacterWidgetComponent, TranslateModule],
})
export class CharacterDetailPage implements OnInit {
  characterDetailStore = inject(CharacterDetailStore);
  route = inject(ActivatedRoute);
  router = inject(Router);

  viewModel = computed(() => this.characterDetailStore.vmDetail());

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const id = Number(params["id"]);
      if (id) {
        this.characterDetailStore.loadCharacterById(id);
      }
    });
  }

  goBack(): void {
    this.router.navigate(["/characters-home/list"]);
  }
}

