import { TypeCompte } from "./TypeCompte.enum";

export class CompteBancaire {
  ncp: number; // Numéro de compte (obligatoire)
  chapitre: TypeCompte;
  dateOuv: Date;
  devise: string;
  intitule: string;
  solde: number;


  constructor(
    ncp: number,
    chapitre: TypeCompte,
    dateOuv: Date,
    devise: string,
    intitule: string,
    solde: number
  ) {
    this.ncp = ncp;
    this.chapitre = chapitre;
    this.dateOuv = dateOuv;
    this.devise = devise;
    this.intitule = intitule;
    this.solde = solde;
  }
}
