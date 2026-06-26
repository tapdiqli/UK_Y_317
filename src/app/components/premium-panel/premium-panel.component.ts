import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-premium-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './premium-panel.component.html',
  styleUrl: './premium-panel.component.css'
})
export class PremiumPanelComponent implements OnInit {
  @Input() brandName: string = 'Royal Club';
  @Input() logoUrl: string = '/assets/logo.svg';
  @Input() bonusAmount: string = '£1000';
  @Input() bonusText: string = 'Welcome Package + 50 Free Spins';
  @Input() ratingScore: number = 10;
  @Input() features: string[] = ['24/7 VIP Concierge', 'Instant Withdrawals', 'Exclusive Live Tables'];
  @Input() ctaLink: string = 'https://out.com/offer';
  
  ratingDisplay: string = '10.0';
  starsDisplay: string = '★★★★★';
  trackedCtaLink: string = '';

  constructor(private route: ActivatedRoute) {}
  
  ngOnInit() {
    this.formatRating();
    this.updateTrackingLink();
  }
  
  private updateTrackingLink() {
    this.route.queryParams.subscribe(params => {
      const gclid = params['gclid'];
      if (gclid) {
        this.trackedCtaLink = `${this.ctaLink}${gclid}`;
      } else {
        this.trackedCtaLink = this.ctaLink;
      }
    });
  }
  
  private formatRating() {
    // Format numeric rating
    this.ratingDisplay = this.ratingScore.toFixed(1);
    
    // Determine stars based on the 10-9.5 descending logic
    // We treat rating 10 -> pos 1, 9.9 -> pos 2, etc. for the requirement:
    // <=3 is 5 stars, <=7 is 4.5 stars, else 4 stars
    const position = Math.round((10.0 - this.ratingScore) * 10) + 1;
    
    if (position <= 3) {
      this.starsDisplay = '★★★★★';
    } else if (position <= 7) {
      this.starsDisplay = '★★★★½';
    } else {
      this.starsDisplay = '★★★★☆';
    }
  }
}