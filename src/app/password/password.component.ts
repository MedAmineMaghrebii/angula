import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { OtpService } from '../Services/otp-service.service';

@Component({
  selector: 'app-password',
  templateUrl: './password.component.html',
  standalone :false,
  styleUrls: ['./password.component.css'] // attention au 'styleUrls' (avec s)
})
export class PasswordComponent {
  myform = new FormGroup({
    Email: new FormControl('', [
      Validators.required,
      Validators.email
    ])
  });

  errorMessage: string = '';
     
  constructor(private emailservice: OtpService) {}

  motDePasseOublie() {
    const email = this.myform.value.Email;
    if (!email) {
      this.errorMessage = "Veuillez entrer votre email.";
      return;
    }

    this.emailservice.forgotPassword(email).subscribe({
      next: res => {
        alert("Un nouveau mot de passe vous a été envoyé par email.");
        this.errorMessage = '';
      },
      error: err => {
        console.error(err);
        this.errorMessage = "Une erreur s'est produite ou l'email est introuvable.";
      }
    });
  }
}
