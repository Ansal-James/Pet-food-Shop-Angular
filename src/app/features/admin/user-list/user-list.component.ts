import { Component, OnInit } from '@angular/core';
import { AdminService } from 'src/app/core/services/admin.service';
import { Router } from '@angular/router';
import { User } from 'src/app/core/models/user.model'; 

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
})
export class UserListComponent implements OnInit {
  users: User[] = [];

  constructor(private admin: AdminService, private router: Router) {}

  ngOnInit() {
    this.users = this.admin.getAllUsers();
  }

  viewUser(id: number) {
    this.router.navigate(['/admin/users', id]);
  }
  deleteUser(id: number){
    if(confirm('Are you sure you want to delete this user?')){
      this.admin.deleteUser(id);
      this.users = this.admin.getAllUsers(); // Refresh the list
    }
  }
}
