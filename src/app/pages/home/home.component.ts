import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LuxuryShowcaseComponent } from '../../components/luxury-showcase/luxury-showcase.component';
import { PremiumPanelComponent } from '../../components/premium-panel/premium-panel.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, LuxuryShowcaseComponent, PremiumPanelComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
