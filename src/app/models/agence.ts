export class Agence {
    idAgence?: number; // optionnel
    nom: string;
    adresse: string;
    telephone: string;
    email: string;
  
    constructor(
      nom: string,
      adresse: string,
      telephone: string,
      email: string,
      idAgence?: number // aussi optionnel ici
    ) {
      this.nom = nom;
      this.adresse = adresse;
      this.telephone = telephone;
      this.email = email;
      if (idAgence !== undefined) {
        this.idAgence = idAgence;
      }
    }
  }
  