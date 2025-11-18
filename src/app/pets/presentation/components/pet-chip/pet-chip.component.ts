import { NgClass } from "@angular/common";
import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { PetSortStats } from "../../../shared/application/interfaces/pet-sort.interface";

@Component({
  selector: "app-pet-chip",
  imports: [NgClass],
  templateUrl: "./pet-chip.component.html",
  styleUrl: "./pet-chip.component.scss",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PetChipComponent {
  label = input.required<string>();
  value = input.required<PetSortStats>();
  selected = input<boolean>(false);
  toggled = output<PetSortStats>();

  toggleSelected(): void {
    this.toggled.emit(this.value());
  }

}
