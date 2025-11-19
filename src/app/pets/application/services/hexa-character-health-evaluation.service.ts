import { Injectable, inject } from "@angular/core";
import { HexaCharacter } from "../../domain/entity/hexa-character/hexa-character.entity";
import { HexaCharacterHealth } from "../../domain/enums/hexa-character-health.enum";
import { HexaCharacterHealthEvaluationService as DomainHexaCharacterHealthEvaluationService } from "../../domain/services/hexa-character-health-evaluation.service";

/**
 * Application service for evaluating hexa character health
 * Acts as a facade to the domain service
 */
@Injectable()
export class HexaCharacterHealthEvaluationService {
  private readonly domainService = inject(DomainHexaCharacterHealthEvaluationService);

  evaluate(hexaCharacter: HexaCharacter): HexaCharacterHealth {
    return this.domainService.evaluate(hexaCharacter);
  }
}

