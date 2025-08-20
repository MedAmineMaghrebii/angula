export class CriteresEligibilite {
  criteresEligibilteCode?: number;
  classement: number;
  cnp: number;
  gelJudiciaire: boolean;
  oppositionFicheClientCompte: boolean;
  preavisRegularises: number;
  client: any;

  constructor(
    classement: number,
    cnp: number,
    gelJudiciaire: boolean,
    oppositionFicheClientCompte: boolean,
    preavisRegularises: number,
    client: any,
    criteresEligibilteCode?: number
  ) {
    this.classement = classement;
    this.cnp = cnp;
    this.gelJudiciaire = gelJudiciaire;
    this.oppositionFicheClientCompte = oppositionFicheClientCompte;
    this.preavisRegularises = preavisRegularises;
    this.client = client;
    if (criteresEligibilteCode !== undefined) {
      this.criteresEligibilteCode = criteresEligibilteCode;
    }
  }
}
