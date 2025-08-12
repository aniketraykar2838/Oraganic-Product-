import { Component } from '@angular/core';

type SectionKey = 'mission' | 'farming' | 'values' | 'certifications' | 'sustainability' | 'promise';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  sections: Record<SectionKey, boolean> = {
    mission: true,
    farming: true,
    values: true,
    certifications: true,
    sustainability: true,
    promise: true
  };

  toggleSection(section: SectionKey) {
    this.sections[section] = !this.sections[section];
  }
}
