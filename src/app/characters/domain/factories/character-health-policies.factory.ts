import { CharacterKind } from "../enums/character-kind.enum";
import { MageHealthPolicy } from "../policies/mage-health.policy";
import { RangerHealthPolicy } from "../policies/ranger-health.policy";
import { WarriorHealthPolicy } from "../policies/warrior-health.policy";
import { HealthPolicyService } from "../services/health-policy.service";
import { CharacterKindType } from "../types/character-kind.type";

export class CharacterHealthPoliciesFactory {
  create(kind: CharacterKindType): HealthPolicyService {
    switch (kind) {
      case CharacterKind.WARRIOR:
        return new WarriorHealthPolicy();
      case CharacterKind.MAGE:
        return new MageHealthPolicy();
      case CharacterKind.RANGER:
        return new RangerHealthPolicy();
      default:
        throw new Error("Invalid character kind");
    }
  }
}

