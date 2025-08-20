import { Cheque } from "./cheque";
import { Client } from "./client";

export class ChequeRecu {
  id?: number; // optionnel car généré par le backend
  cheque: Cheque;
  destinataire: Client;
  nomExpediteur: string;
  dateReception: Date; // Utilisation d'une chaîne de caractères pour la date

  constructor(
    cheque: Cheque,
    destinataire: Client,
    nomExpediteur: string,
    dateReception: Date // Valeur par défaut (date actuelle)
  ) {
    this.cheque = cheque;
    this.destinataire = destinataire;
    this.nomExpediteur = nomExpediteur;
    this.dateReception = dateReception;
  }
}
