import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private router: Router){}

  login(){

    if(this.email === "admin" && this.password === "1234")
    {
        this.router.navigate(['/dashboard']);
    }
    else
    {
        alert("Invalid login");
    }

  }

}