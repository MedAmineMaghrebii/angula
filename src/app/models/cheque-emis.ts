import { Cheque } from "./cheque";
import { Client } from "./client";

export class ChequeEmis {
  id?: number; // optionnel car généré par le backend
  cheque: Cheque;
  emetteur: Client;
  nomBeneficiaire: string;
  dateEmission?: Date; // optionnel car défini automatiquement

  constructor(
    cheque: Cheque,
    emetteur: Client,
    nomBeneficiaire: string,
    dateEmission?: Date // optionnel, défini automatiquement si non fourni
  ) {
    this.cheque = cheque;
    this.emetteur = emetteur;
    this.nomBeneficiaire = nomBeneficiaire;
    this.dateEmission = dateEmission  
  }
}
