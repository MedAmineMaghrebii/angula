import { Cheque } from "./cheque";
import { Client } from "./client";
import { EtatCheque } from "./etat-cheque.enum";

export class ChequeEmisRecu {
  id?: number;
  cheque: Cheque;
  emetteur: Client;
  beneficiaire: Client;
  dateEmission: Date;
  etat :EtatCheque

  constructor(
    cheque: Cheque,
    beneficiaire: Client,
    emetteur: Client,
      etat :EtatCheque ,
    dateEmission?: Date,
    id?: number,
  ) {
    this.id = id;
    this.cheque = cheque;
    this.emetteur = emetteur;
    this.beneficiaire = beneficiaire;
    this.etat = etat
    this.dateEmission = dateEmission ?? new Date(); // Défaut à aujourd'hui
  }
}
