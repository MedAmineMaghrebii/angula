import { Component } from '@angular/core';
import { IdClientService } from '../Services/id-client.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebaradmin',
  standalone: false,
  templateUrl: './sidebaradmin.component.html',
  styleUrl: './sidebaradmin.component.css'
})
export class SidebaradminComponent {
  constructor( private idClientService : IdClientService ,
    private router : Router
  ){

  }
  isClosed = true
  ;

  toggleSidebar() {
    this.isClosed = !this.isClosed;
  }
 logout(event: Event) {
    event.preventDefault();
    this.idClientService.clearCompte();

    localStorage.clear();
    sessionStorage.clear();

    history.pushState(null, '', window.location.href);
    window.onpopstate = () => {
      history.go(1);
    };








    this.router.navigate(['/']);
  }
}
