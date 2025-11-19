import { ChangeDetectionStrategy, Component, computed, input } from "@angular/core";
import { NgClass } from "@angular/common";

@Component({
  selector: "app-pet-trait",
  imports: [NgClass],
  templateUrl: "./pet-trait.component.html",
  styleUrl: "./pet-trait.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
})
export class HexaCharacterTraitComponent {
  name = input.required<string>();
  value = input.required<string>();
  color = input<string>();
  size = input<"sm" | "md" | "lg">("sm");

  colorClass = computed(() => {
    const colorValue = this.color();
    return colorValue ? `text-${colorValue}-200` : "text-gray-200";
  });

  sizeClass = computed(() => {
    return this.size() === "sm" ? "text-sm" : this.size() === "md" ? "text-md" : "text-lg";
  });
}
