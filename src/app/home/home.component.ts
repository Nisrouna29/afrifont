import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IconService } from '../icon.service';
import { Icon } from '../icon';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  icons: Icon[] = [];

  constructor(
    private iconService: IconService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.icons = this.iconService.getAllIcons();
  }

  navigateToIcon(iconId: string): void {
    this.router.navigate(['/icon', iconId]);
  }

  navigateToAuth(): void {
    this.router.navigate(['/auth']);
  }

  navigateToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}
