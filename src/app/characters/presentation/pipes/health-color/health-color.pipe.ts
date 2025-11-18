import { Pipe, PipeTransform } from "@angular/core";
import { CharacterHealth } from "../../../domain/enums/character-health.enum";

@Pipe({
  name: "healthColor",
  pure: true,
  standalone: true,
})
export class HealthColorPipe implements PipeTransform {
  transform(value: CharacterHealth): string {
    const map: Record<CharacterHealth, string> = {
      [CharacterHealth.UNHEALTHY]: "red",
      [CharacterHealth.HEALTHY]: "yellow",
      [CharacterHealth.VERY_HEALTHY]: "green",
    };

    return map[value] ?? "gray";
  }
}

