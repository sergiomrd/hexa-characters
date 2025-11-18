import { PetKind } from "../enums/pet-kind.enum";
import { CatHealthPolicy } from "../policies/cat-health.policy";
import { DogHealthPolicy } from "../policies/dog-health.policy";
import { HealthPolicyService } from "../services/health-policy.service";
import { PetKindType } from "../types/pet-kind.type";

export class PetHealthPoliciesFactory {
  create(kind: PetKindType): HealthPolicyService {
    switch (kind) {
      case PetKind.DOG:
        return new DogHealthPolicy();
      case PetKind.CAT:
        return new CatHealthPolicy();
      default:
        throw new Error("Invalid pet kind");
    }
  }
}
