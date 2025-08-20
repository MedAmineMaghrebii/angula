import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthenService } from '../Services/authen.service';
import { CompteUtilisateur } from '../models/compte-utilisateur';
import { Router } from '@angular/router';
import { IdClientService } from '../Services/id-client.service';
import { OtpService } from '../Services/otp-service.service';

@Component({
  selector: 'app-accueil',
  standalone: false,
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.css'
})
export class AccueilComponent {
  myform = new FormGroup({
    Email: new FormControl('', [
      Validators.required,
    ]),
    Motpasse: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),
  });

  errorMessage: string = '';  // Variable pour stocker le message d'erreur

  constructor(
    private AuthenService: AuthenService,
    private router: Router,
    private Compteservice: IdClientService ,
    private emailservice :OtpService
  ) {}

 connexion() {
  if (this.myform.valid) {
    const utilisateur = new CompteUtilisateur(
      this.myform.value.Motpasse ?? '123455', this.myform.value.Email!
    );

    this.AuthenService.login(utilisateur).subscribe({
      next: (response: any) => { // Prends aussi en compte la réponse du backend
        console.log('Connexion réussie', response.role ,'hello');
        // Sauvegarde du token dans le localStorage
        localStorage.setItem('token', response.token);
        this.Compteservice.setCompte(utilisateur);

       if (response.role === 'client') {
  this.router.navigate(['/Home'], { replaceUrl: true });
} else if (response.role === 'agence') {
  this.router.navigate(['/Agence'], { replaceUrl: true });
} else {
  this.router.navigate(['/allAgence'], { replaceUrl: true });
}

      }, 
      error: (error: any) => {
        console.error('Erreur de connexion', error);
        this.errorMessage = 'Identifiants incorrects, veuillez réessayer.';
      }
    });
  } else { 
    this.errorMessage = 'Veuillez remplir tous les champs correctement.';
  }
  
}





















motDePasseOublie() {
this.router.navigate(['/forgetPassword'])
}

  






}
