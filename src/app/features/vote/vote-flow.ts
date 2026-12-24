import { Component, signal } from '@angular/core';
import { Button } from '../../shared/components/button/button';
import { ProgressBar } from '../../shared/components/progress-bar/progress-bar';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Button, ProgressBar, RouterOutlet],
  selector: 'app-vote-flow',
  styleUrl: './vote-flow.css',
  templateUrl: './vote-flow.html',
})
export class VoteFlow {
   readonly steps= signal([
    "Connection",
    "Selection",
    "Send",
    "Success"
  ]);

  currentStep = signal(0);

  navigate(step: number){
    if (this.currentStep() + step >= 0 && this.currentStep() + step < this.steps().length){
      this.currentStep.update((num) => num + step)
    }
  }
}
