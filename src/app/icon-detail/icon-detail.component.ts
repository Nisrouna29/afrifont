import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IconService } from '../icon.service';
import { Icon } from '../icon';

@Component({
  selector: 'app-icon-detail',
  imports: [CommonModule],
  templateUrl: './icon-detail.component.html',
  styleUrl: './icon-detail.component.css'
})
export class IconDetailComponent implements OnInit {
  icon: Icon | undefined;
  relatedIcons: Icon[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private iconService: IconService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const iconId = params['id'];
      this.icon = this.iconService.getIconById(iconId);

      if (this.icon?.relatedIcons) {
        this.relatedIcons = this.icon.relatedIcons;
      } else {
        // Get some random related icons if none are specified
        const allIcons = this.iconService.getAllIcons();
        this.relatedIcons = allIcons
          .filter(i => i.id !== iconId)
          .slice(0, 6);
      }
    });
  }

  navigateToIcon(iconId: string): void {
    this.router.navigate(['/icon', iconId]);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  downloadIcon(format: string): void {
    console.log(`Downloading ${this.icon?.name} in ${format} format`);
    // Implement actual download logic here
  }

  favoriteIcon(): void {
    console.log(`Favoriting ${this.icon?.name}`);
    // Implement favorite logic here
  }

  shareIcon(): void {
    console.log(`Sharing ${this.icon?.name}`);
    // Implement share logic here
  }

  embedIcon(): void {
    console.log(`Embedding ${this.icon?.name}`);
    // Implement embed logic here
  }

  navigateToAuth(): void {
    this.router.navigate(['/auth']);
  }
}
