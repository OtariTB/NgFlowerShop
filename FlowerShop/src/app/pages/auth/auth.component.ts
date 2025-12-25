import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  isOpen = signal(false);
  step = signal<'phone' | 'code' | 'reset'>('phone');
  submittedPhone = signal<string>('');
  authMode = signal<'signin' | 'signup'>('signup');

  phoneForm: FormGroup = this.fb.group({
    phone: ['', [Validators.required, Validators.minLength(10)]],
  });

  codeForm: FormGroup = this.fb.group({
    code: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor() {
    effect(() => {
      this.isOpen.set(this.authService.showAuthModal());
      if (this.authService.showAuthModal()) {
        const mode = this.authService.authMode();
        this.step.set(mode === 'reset' ? 'reset' : 'phone');
      }
    });
  }

  openModal() {
    this.isOpen.set(true);
    this.authService.openAuthModal();
    this.step.set('phone');
  }

  closeModal() {
    this.isOpen.set(false);
    this.authService.closeAuthModal();
    this.phoneForm.reset();
    this.codeForm.reset();
    this.step.set('phone');
    this.submittedPhone.set('');
  }

  async onPhoneContinue() {
    if (this.phoneForm.invalid) return;

    const { phone } = this.phoneForm.value;
    console.log('Phone authentication:', phone);
    
    this.submittedPhone.set(phone);
    this.step.set('code');
  }

  editPhone() {
    this.step.set('phone');
  }

  resendCode() {
    console.log('Resending code to:', this.submittedPhone());
  }

  switchAuthMode(mode: 'signin' | 'signup') {
    this.authMode.set(mode);
  }

  showResetPassword() {
    this.step.set('reset');
    this.phoneForm.reset();
  }

  async onResetPasswordContinue() {
    if (this.phoneForm.invalid) return;

    const { phone } = this.phoneForm.value;
    console.log('Password reset for phone:', phone);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    this.closeModal();
  }

  async onCodeSubmit() {
    if (this.codeForm.invalid) return;

    const { code } = this.codeForm.value;
    console.log('Verifying code:', code);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    this.closeModal();
    this.router.navigate(['/']);
  }

  async loginWithGoogle() {
    console.log('Login with Google');
    await new Promise(resolve => setTimeout(resolve, 1000));
    this.closeModal();
    this.router.navigate(['/']);
  }

  async loginWithApple() {
    console.log('Login with Apple');
    await new Promise(resolve => setTimeout(resolve, 1000));
    this.closeModal();
    this.router.navigate(['/']);
  }
}
