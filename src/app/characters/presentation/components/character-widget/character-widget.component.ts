import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Mage } from '../../../domain/entity/mage/mage.entity';
import { Ranger } from '../../../domain/entity/ranger/ranger.entity';
import { Character } from '../../../domain/entity/character/character.entity';
import { CharacterHealthEvaluationService } from '../../../application/services/character-health-evaluation.service';
import { HealthColorPipe } from '../../pipes/health-color/health-color.pipe';
import { CharacterTraitComponent } from '../character-trait/character-trait.component';

@Component({
  selector: 'app-character-widget',
  imports: [CharacterTraitComponent, TranslateModule],
  templateUrl: './character-widget.component.html',
  styleUrl: './character-widget.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CharacterHealthEvaluationService, HealthColorPipe],
})
export class CharacterWidgetComponent {
  characterHealthEvaluationService = inject(CharacterHealthEvaluationService);
  healthColorPipe = inject(HealthColorPipe);

  character = input.required<Character>();

  isMage = computed(() => Mage.isMage(this.character()));
  isRanger = computed(() => Ranger.isRanger(this.character()));

  manaPoints = computed(() => {
    const character = this.character();
    if (Mage.isMage(character) || Ranger.isRanger(character)) {
      return character.manaPoints.toString();
    }
    return "0";
  });

  health = computed(() => this.characterHealthEvaluationService.evaluate(this.character()));

  healthColor = computed(() => {
    return this.healthColorPipe.transform(this.health());
  });
}

