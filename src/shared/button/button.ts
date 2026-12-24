import { Component } from '@angular/core';
import { input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button',
  styleUrl: './button.css',
  templateUrl: './button.html',
})
export class Button {
  readonly text = input.required<string>();
  readonly altText = input.required<string>();
}
