import { Component, OnInit } from '@angular/core';
import { ClientServiceService } from '../Services/client-service.service';

@Component({
  selector: 'app-gerer-client',
  standalone: false,
  templateUrl: './gerer-client.component.html',
  styleUrl: './gerer-client.component.css'
})
export class GererClientComponent implements OnInit {
 ngOnInit(): void {
   
 }
 constructor(private clientservice : ClientServiceService){

 }
}
