import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { CharacterSortStats } from "../../../shared/application/interfaces/character-sort.interface";

@Component({
  selector: "app-character-chip",
  templateUrl: "./character-chip.component.html",
  styleUrl: "./character-chip.component.scss",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule],
})
export class CharacterChipComponent {
  value = input.required<CharacterSortStats>();
  selected = input<boolean>(false);
  toggled = output<CharacterSortStats>();

  onToggle(): void {
    this.toggled.emit(this.value());
  }
}

