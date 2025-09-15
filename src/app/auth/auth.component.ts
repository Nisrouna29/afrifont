import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  imports: [CommonModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {
  activeTab: 'signin' | 'signup' = 'signin';

  constructor(private router: Router) {}

  setActiveTab(tab: 'signin' | 'signup'): void {
    this.activeTab = tab;
  }

  goHome(): void {
    this.router.navigate(['/']);
  }

  togglePasswordVisibility(input: HTMLInputElement, event: Event): void {
    const target = event.target as HTMLElement;
    if (!target) return;

    if (input.type === 'password') {
      input.type = 'text';
      target.classList.remove('fa-eye');
      target.classList.add('fa-eye-slash');
    } else {
      input.type = 'password';
      target.classList.remove('fa-eye-slash');
      target.classList.add('fa-eye');
    }
  }

  onSubmit(formType: 'signin' | 'signup'): void {
    console.log(`${formType} form submitted`);
    // Implement actual authentication logic here
  }
}
