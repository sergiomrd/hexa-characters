import { NgClass } from "@angular/common";
import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { HexaCharacterSortStats } from "../../../shared/application/interfaces/hexa-character-sort.interface";

@Component({
  selector: "app-pet-chip",
  imports: [NgClass],
  templateUrl: "./pet-chip.component.html",
  styleUrl: "./pet-chip.component.scss",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HexaCharacterChipComponent {
  label = input.required<string>();
  value = input.required<HexaCharacterSortStats>();
  selected = input<boolean>(false);
  toggled = output<HexaCharacterSortStats>();

  toggleSelected(): void {
    this.toggled.emit(this.value());
  }

}
