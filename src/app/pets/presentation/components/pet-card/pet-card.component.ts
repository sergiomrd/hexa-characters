import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";
import { Cat } from "../../../domain/entity/cat/cat.entity";
import { Pet } from "../../../domain/entity/pet/pet.entity";
import { PetHealthEvaluationService } from "../../../application/services/pet-health-evaluation.service";
import { HealthColorPipe } from "../../pipes/health-color/health-color.pipe";
import { PetTraitComponent } from "../pet-trait/pet-trait.component";

@Component({
  selector: "app-pet-card",
  templateUrl: "./pet-card.component.html",
  styleUrl: "./pet-card.component.scss",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PetTraitComponent, TranslateModule],
  providers: [PetHealthEvaluationService, HealthColorPipe],
})
export class PetCardComponent {
  petHealthEvaluationService = inject(PetHealthEvaluationService);
  healthColorPipe = inject(HealthColorPipe);

  pet = input.required<Pet>();


  isCat = computed(() => Cat.isCat(this.pet()));

  lives = computed(() => {
    const pet = this.pet();
    if (Cat.isCat(pet)) {
      return pet.numberOfLives.toString() ?? 0;
    }
    return "0";
  });

  health = computed(() => this.petHealthEvaluationService.evaluate(this.pet()));

  healthColor = computed(() => {
    return this.healthColorPipe.transform(this.health());
  });
}
