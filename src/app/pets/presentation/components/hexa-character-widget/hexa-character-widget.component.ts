import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Cat } from '../../../domain/entity/cat/cat.entity';
import { HexaCharacter } from '../../../domain/entity/hexa-character/hexa-character.entity';
import { HexaCharacterHealthEvaluationService } from '../../../application/services/hexa-character-health-evaluation.service';
import { HealthColorPipe } from '../../pipes/health-color/health-color.pipe';
import { HexaCharacterTraitComponent } from '../hexa-character-trait/hexa-character-trait.component';

@Component({
  selector: 'app-pet-widget',
  imports: [HexaCharacterTraitComponent, TranslateModule],
  templateUrl: './pet-widget.component.html',
  styleUrl: './pet-widget.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [HexaCharacterHealthEvaluationService, HealthColorPipe],
})
export class HexaCharacterWidgetComponent {
  hexaCharacterHealthEvaluationService = inject(HexaCharacterHealthEvaluationService);
  healthColorPipe = inject(HealthColorPipe);

  pet = input.required<HexaCharacter>();


  isCat = computed(() => Cat.isCat(this.pet()));

  lives = computed(() => {
    const hexaCharacter = this.pet();
    if (Cat.isCat(hexaCharacter)) {
      return hexaCharacter.numberOfLives.toString() ?? 0;
    }
    return "0";
  });

  health = computed(() => this.hexaCharacterHealthEvaluationService.evaluate(this.pet()));

  healthColor = computed(() => {
    return this.healthColorPipe.transform(this.health());
  });
}
