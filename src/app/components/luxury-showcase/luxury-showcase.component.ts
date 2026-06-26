import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-luxury-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './luxury-showcase.component.html',
  styleUrl: './luxury-showcase.component.css'
})
export class LuxuryShowcaseComponent implements OnInit {
  headline = 'Best UK Online Casino Offers & Welcome Bonuses';
  subtitle = 'Westminster Wins reviews trusted UKGC-licensed casinos so you can play safely online. Compare top welcome bonuses, free spins, and exclusive deals from leading UK casino sites.';
  ctaLink: string = 'https://out.com/offer';
  trackedCtaLink: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const gclid = params['gclid'];
      if (gclid) {
        this.trackedCtaLink = `${this.ctaLink}${gclid}`;
      } else {
        this.trackedCtaLink = this.ctaLink;
      }
    });
  }
}