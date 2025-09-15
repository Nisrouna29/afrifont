import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IconService } from '../icon.service';
import { Icon } from '../icon';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  activeTab: string = 'general';
  activeSidebarItem: string = 'icons';
  isDragOver: boolean = false;
  viewMode: string = 'grid';
  myIcons: Icon[] = [];
  totalIcons: number = 0;
  totalDownloads: number = 0;
  totalLikes: number = 0;
  totalRevenue: number = 0;

  constructor(
    private router: Router,
    private iconService: IconService
  ) {}

  ngOnInit(): void {
    this.loadMyIcons();
  }

  loadMyIcons(): void {
    // For now, we'll use all icons as "my icons" - in a real app, this would be filtered by user
    this.myIcons = this.iconService.getAllIcons();
    this.calculateStats();
  }

  calculateStats(): void {
    this.totalIcons = this.myIcons.length;
    this.totalDownloads = this.myIcons.reduce((sum, icon) => sum + icon.downloads, 0);
    this.totalLikes = Math.floor(this.totalDownloads * 0.6); // Simulate likes as 60% of downloads
    this.totalRevenue = Math.floor(this.totalDownloads * 0.02); // Simulate revenue as $0.02 per download
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  setActiveSidebarItem(item: string): void {
    this.activeSidebarItem = item;
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  logout(): void {
    console.log('Logout clicked');
    // Implement logout logic here
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      console.log('Files dropped:', files);
      // Handle file upload here
    }
  }

  onFileSelected(event: Event): void {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      console.log('File selected:', target.files[0]);
      // Handle file upload here
    }
  }

  triggerFileInput(): void {
    const fileInput = document.getElementById('file-input') as HTMLInputElement;
    fileInput?.click();
  }

  setViewMode(mode: string): void {
    this.viewMode = mode;
  }

  editIcon(iconId: string): void {
    console.log('Edit icon:', iconId);
    // Implement edit functionality
  }

  deleteIcon(iconId: string): void {
    console.log('Delete icon:', iconId);
    // Implement delete functionality
  }

  uploadNewIcon(): void {
    this.setActiveSidebarItem('upload');
  }

  getLikesCount(downloads: number): number {
    return Math.floor(downloads * 0.6);
  }

  getViewsCount(downloads: number): number {
    return Math.floor(downloads * 1.5);
  }
}
