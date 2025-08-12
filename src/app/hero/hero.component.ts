import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  headingLine1 = 'Shop 100% Certified Organic Products';
  headingLine2 = 'From Organic India™ – Trusted Wellness Brand';
  subNote = 'Freshly harvested, chemical-free & eco-friendly.';
  btnLabel = 'Shop Now';
}
