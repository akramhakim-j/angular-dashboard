import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss']
})
export class SignInComponent implements OnInit {
  signInForm: FormGroup;
  submitted = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signInForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }
  }

  get formControls() {
    return this.signInForm.controls;
  }

  submit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.signInForm.invalid) {
      return;
    }

    const { username, password } = this.signInForm.value;

    this.authService.login(username, password)
      .subscribe((response) => {
        if (response) {
          this.router.navigate(['/dashboard']);
          return;
        }

        this.errorMessage = 'Unable to sign in. Check your username and password and try again.';
      }
    );
  }
}
