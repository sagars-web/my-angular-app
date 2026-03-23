import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormsModule],   // ⭐ IMPORTANT
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserFormComponent {

  user = {
    FullName: '',
    Email: '',
    Password: ''
  };

  constructor(private http: HttpClient) {}

  saveUser() {

    this.http.post('http://localhost:3000/addUser', this.user)
      .subscribe(res => {
        alert("User Saved Successfully");
      });

  }

}