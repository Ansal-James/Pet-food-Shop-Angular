import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from 'src/app/core/services/admin.service';
import { User } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css'],
})
export class UserDetailsComponent implements OnInit {
  user?: User;
  // dummyOrders: string[] = [
  //   'Dog Food - 5kg Bag - ₹1200',
  //   'Cat Treats - 500g - ₹400',
  //   'Fish Flakes - 250g - ₹300',
  // ];

  constructor(private admin: AdminService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.user = this.admin.getUserById(+id);
    }
  }

  back() {
    this.router.navigate(['/admin/users']);
  }
}
