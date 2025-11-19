import { Injectable, inject } from "@angular/core";
import { HexaCharacter } from "../entity/hexa-character/hexa-character.entity";
import { HexaCharacterHealth } from "../enums/hexa-character-health.enum";
import { HexaCharacterHealthPoliciesFactory } from "../factories/hexa-character-health-policies.factory";

/**
 * Domain service for evaluating hexa character health
 * Encapsulates the logic of selecting and applying the appropriate health policy
 */
@Injectable()
export class HexaCharacterHealthEvaluationService {
  private readonly healthPoliciesFactory = inject(HexaCharacterHealthPoliciesFactory);

  evaluate(hexaCharacter: HexaCharacter): HexaCharacterHealth {
    const policy = this.healthPoliciesFactory.create(hexaCharacter.kind());
    return policy.evaluate(hexaCharacter);
  }
}

