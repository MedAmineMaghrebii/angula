// etat-cheque.enum.ts
export enum EtatCheque {
    NON_SORTI = 'NON_SORTI',   // Chèque non encore sorti (non émis)
    EMIS = 'EMIS',             // Chèque émis, mais pas encore encaissé
    PAYE = 'PAYE',             // Chèque encaissé
    REJETE = 'REJETE',         // Chèque rejeté
    ANNULE = 'ANNULE'          // Chèque annulé
  }
    