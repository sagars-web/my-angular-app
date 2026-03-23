import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../services/user';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user.html'
})
export class UserComponent implements OnInit {

  users: User[] = [];

  user: User = {
    fullName: '',
    email: '',
    password: ''
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  insertUser() {

    this.userService.insertUser(this.user).subscribe(() => {

      this.loadUsers();

      this.user = {
        fullName: '',
        email: '',
        password: ''
      };

    });

  }

  loadUsers() {

    this.userService.getUsers().subscribe((data: User[]) => {
      this.users = data;
    });

  }

}