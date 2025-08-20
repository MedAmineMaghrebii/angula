import { CompteUtilisateur } from "./compte-utilisateur";

export class Agence {
  idAgence?: number; // <- Optionnel
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
  compteUtilisateur: CompteUtilisateur;

  constructor(
    nom: string,
    adresse: string,
    telephone: string,
    email: string  ,
    compteUtilisateur: CompteUtilisateur,
        idAgence?: number  // <- En dernier et optionnel

    
)
     {
        this.nom = nom;
        this.adresse = adresse;
        this.telephone = telephone;
        this.email = email;
        this.compteUtilisateur = compteUtilisateur;

}  }


