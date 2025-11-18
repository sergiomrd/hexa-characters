import { Pipe, PipeTransform } from "@angular/core";
import { PetHealth } from "../../../domain/enums/pet-health.enum";

@Pipe({
  name: "healthColor",
  pure: true,
  standalone: true,
})
export class HealthColorPipe implements PipeTransform {
  transform(value: PetHealth): string {
    const map: Record<PetHealth, string> = {
      [PetHealth.UNHEALTHY]: "red",
      [PetHealth.HEALTHY]: "yellow",
      [PetHealth.VERY_HEALTHY]: "green",
    };

    return map[value] ?? "gray";
  }
}
