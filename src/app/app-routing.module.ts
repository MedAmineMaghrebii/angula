import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccueilComponent } from './accueil/accueil.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { HomePgeComponent } from './home/home-pge/home-pge.component';
import { MainDerogaComponent } from './DemandeDerogatiom/main-deroga/main-deroga.component';
import { MaindemandeComponent } from './demande/maindemande/maindemande.component';
import { TraiteDemandeComponent } from './agence/traite-demande/traite-demande.component';
import { TraitementDemandeDerogationComponent } from './traitement-demande-derogation/traitement-demande-derogation.component';
import { MainContentHomePgeComponent } from './home/main-content-home-pge/main-content-home-pge.component';
import { LesDemandeDerogationComponent } from './les-demande-derogation/les-demande-derogation.component';
import { QrcodelComponent } from './qrcodel/qrcodel.component';
import { ScanneComponent } from './scanne/scanne.component';
import { VerifierOtpComponent } from './verifier-otp/verifier-otp.component';
import { EtatChequeComponent } from './etat-cheque/etat-cheque.component';
import { FooterComponent } from './footer/footer.component';
import { CritereEligibiliteComponent } from './critere-eligibilite/critere-eligibilite.component';
import { LaValidationChequeComponent } from './la-validation-cheque/la-validation-cheque.component';
import { LeTraiteChequeComponent } from './le-traite-cheque/le-traite-cheque.component';
import { ChatbotComponent } from './chatbot/chatbot.component';
import { AjouteClientComponent } from './ajoute-client/ajoute-client.component';
import { MotdePasseClientComponent } from './motde-passe-client/motde-passe-client.component';
import { LesClientsComponent } from './les-clients/les-clients.component';
import { ModifieClientComponent } from './modifie-client/modifie-client.component';
import { AllagenceComponent } from './allagence/allagence.component';
import { AjouteagenceComponent } from './ajouteagence/ajouteagence.component';
import { UpdateAgenceComponent } from './update-agence/update-agence.component';
import { UpdateParameterecritereComponent } from './update-parameterecritere/update-parameterecritere.component';
import { LecritereComponent } from './lecritere/lecritere.component';
import { AjoutecriterelComponent } from './toutlesclientamodifeetajoute/ajoutecriterel.component';
import { AddcritereComponent } from './addcritere/addcritere.component';
import { UpdatecritereComponent } from './updatecritere/updatecritere.component';
import { LesreservationComponent } from './lesreservation/lesreservation.component';
import { TraitemenetchequeagenceComponent } from './traitemenetchequeagence/traitemenetchequeagence.component';
import { PasswordComponent } from './password/password.component';
import { NotificationComponent } from './notification/notification.component';
import { AlldemandelaComponent } from './alldemandela/alldemandela.component';
import { LesdemandeladerogationComponent } from './lesdemandeladerogation/lesdemandeladerogation.component';

const routes: Routes = [
     { path:"sideBar" ,component:SidebarComponent},
     { path:"Home" ,component:MainContentHomePgeComponent},
     { path:"" ,component:AccueilComponent},

     { path:"DemandeDerogation" ,component:MainDerogaComponent},
     { path:"DemandeCarnetCheque" ,component:MaindemandeComponent},
          { path:"Lesreservation" ,component:LesreservationComponent},  

     { path:"Agence" ,component:TraiteDemandeComponent},  
          { path:"forgetPassword" ,component:PasswordComponent},  

               { path:"LesDemandes" ,component:AlldemandelaComponent},  

{ path: 'TraiteCheque/:id', component: TraitemenetchequeagenceComponent },
  { path: 'notifications', component: NotificationComponent },

          { path:"allAgence" ,component:AllagenceComponent},  
                    { path:"Lesdemandederogation" ,component:LesdemandeladerogationComponent},  

               { path:"ParametresCritereEligibilite" ,component:LecritereComponent},  
     { path:"CritereEligibilite" ,component:AjoutecriterelComponent},  

               { path:"ajouteagence" ,component:AjouteagenceComponent},  
                { path:"modifierParametersCritere" ,component:UpdateParameterecritereComponent},  
               { path: 'AjouterCritere/:codeClient/:numIdentite', component: AddcritereComponent },
                { path: 'ModifierCritere/:codeClient/:numIdentite', component: UpdatecritereComponent },




{ path: 'editagence/:id', component: UpdateAgenceComponent },

     { path:"ajouteClient" ,component:AjouteClientComponent},  
     { path:"MotdePasseClient" ,component:MotdePasseClientComponent},  
          { path:"LesClients" ,component:LesClientsComponent},  
{ path: 'ModifierClient/:codeClient/:numIdentite', component: ModifieClientComponent },
     {   path: 'traitementDemandederogation/:id'
      ,component:TraitementDemandeDerogationComponent},
      
     {   path: 'AllDemandeDerogation' 
      ,component:LesDemandeDerogationComponent},  
      { path:"codeqr" ,component:QrcodelComponent},  
      { path:"scanne" ,component:ScanneComponent},    
            { path:"otpVerifie" ,component:VerifierOtpComponent},  
            { path:"critereeligibilite" ,component:CritereEligibiliteComponent},  

      { path:"traiteCheque" ,component:LeTraiteChequeComponent},  
      { path:"etatCheque" ,component:EtatChequeComponent},  
      { path:"footer" ,component:FooterComponent},




 






     

     

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
