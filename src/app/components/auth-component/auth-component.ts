import { Component } from '@angular/core';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-auth',
  imports: [],
  templateUrl: './auth-component.html',
  styleUrl: './auth-component.css',
})
export class AuthComponent {
 nom='';
 prenom='';
 email='';
 password='';
 confirmpassw='';
 constructor( private authservice:AuthService){}

}
