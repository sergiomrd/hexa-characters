import { Pipe, PipeTransform } from "@angular/core";
import { HexaCharacterHealth } from "../../../domain/enums/hexa-character-health.enum";

@Pipe({
  name: "healthColor",
  pure: true,
  standalone: true,
})
export class HealthColorPipe implements PipeTransform {
  transform(value: HexaCharacterHealth): string {
    const map: Record<HexaCharacterHealth, string> = {
      [HexaCharacterHealth.UNHEALTHY]: "red",
      [HexaCharacterHealth.HEALTHY]: "yellow",
      [HexaCharacterHealth.VERY_HEALTHY]: "green",
    };

    return map[value] ?? "gray";
  }
}
