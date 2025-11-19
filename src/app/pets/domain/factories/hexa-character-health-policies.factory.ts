import { HexaCharacterKind } from "../enums/hexa-character-kind.enum";
import { CatHealthPolicy } from "../policies/cat-health.policy";
import { DogHealthPolicy } from "../policies/dog-health.policy";
import { HealthPolicyService } from "../services/health-policy.service";
import { HexaCharacterKindType } from "../types/hexa-character-kind.type";

export class HexaCharacterHealthPoliciesFactory {
  create(kind: HexaCharacterKindType): HealthPolicyService {
    switch (kind) {
      case HexaCharacterKind.DOG:
        return new DogHealthPolicy();
      case HexaCharacterKind.CAT:
        return new CatHealthPolicy();
      default:
        throw new Error("Invalid hexa character kind");
    }
  }
}
