export class CompteUtilisateur {
        email: string;
        mdp: string;
        role?:string ;
        constructor(
            mdp: string,
            email: string ,
            role? :string
          ) {
            this.mdp = mdp;
              this.email = email;
              if (role !== undefined) {
                this.role = role;
              }
            
}
}

