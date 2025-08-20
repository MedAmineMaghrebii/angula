import { Cheque } from "./cheque";
import { Client } from "./client";


export class Reservation {
  idReservation?: number;
  cheque: Cheque;
  beneficiaire: Client;
  expediteur: Client;
  dateReservation: Date;
  montant : number
  etat :boolean

  constructor(
    cheque: Cheque,
    beneficiaire: Client,
    expediteur: Client,
    dateReservation: Date,
      montant : number,
      etat :boolean ,

    idReservation?: number
  ) {
    this.idReservation = idReservation;
    this.cheque = cheque;
    this.beneficiaire = beneficiaire;
    this.expediteur = expediteur;
    this.dateReservation = dateReservation;
    this.montant =  montant   
    this.etat =etat
  }
}
