import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],   // ✅ correct
  templateUrl: './dashboard.html'
})
export class DashboardComponent {
constructor(private router: Router){}

  openUserForm(){
    this.router.navigate(['/user-form']);
}
}

