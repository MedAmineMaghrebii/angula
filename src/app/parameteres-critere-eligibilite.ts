export class ParameteresCritereEligibilite {
  id?: number; // optionnel

  chequesEnCirculation: number;
  classement: number;
  cnp: number;
  gelJudiciaire: boolean;
  oppositionFicheClientCompte: boolean;
  preavisRegularises: number;

  constructor(
    chequesEnCirculation: number,
    classement: number,
    cnp: number,
    gelJudiciaire: boolean,
    oppositionFicheClientCompte: boolean,
    preavisRegularises: number,
    id?: number // <- En dernier et optionnel
  ) {
    this.chequesEnCirculation = chequesEnCirculation;
    this.classement = classement;
    this.cnp = cnp;
    this.gelJudiciaire = gelJudiciaire;
    this.oppositionFicheClientCompte = oppositionFicheClientCompte;
    this.preavisRegularises = preavisRegularises;
    this.id = id;
  }
}
