import { Injectable, inject } from "@angular/core";
import { Character } from "../../domain/entity/character/character.entity";
import { CharacterHealth } from "../../domain/enums/character-health.enum";
import { CharacterHealthEvaluationService as DomainCharacterHealthEvaluationService } from "../../domain/services/character-health-evaluation.service";

@Injectable()
export class CharacterHealthEvaluationService {
  private readonly domainService = inject(DomainCharacterHealthEvaluationService);

  evaluate(character: Character): CharacterHealth {
    return this.domainService.evaluate(character);
  }
}

