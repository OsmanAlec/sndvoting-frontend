import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-progress-bar',
  styleUrl: './progress-bar.css',
  templateUrl: './progress-bar.html',
})
export class ProgressBar {


  readonly steps = input<Array<string>>();
  readonly currentStep = input<number>(0);
}
