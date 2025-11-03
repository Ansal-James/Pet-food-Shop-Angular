import { Component, OnInit } from '@angular/core';
import { AdminService } from 'src/app/core/services/admin.service';
import { Router } from '@angular/router';
import { User } from 'src/app/core/models/user.model';
import { MatDialog } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal.component';// ✅ import modal

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
})
export class UserListComponent implements OnInit {
  users: User[] = [];

  constructor(
    private admin: AdminService,
    private router: Router,
    private dialog: MatDialog, // ✅ inject dialog
    private toastr: ToastrService // ✅ inject toastr
  ) {}

  ngOnInit() {
    this.users = this.admin.getAllUsers();
  }

  viewUser(id: number) {
    this.router.navigate(['/admin/users', id]);
  }

  deleteUser(id: number) {
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '400px',
      data: {
        title: 'Confirm Delete',
        message: 'Are you sure you want to delete this user?',
      },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.admin.deleteUser(id);
        this.users = this.admin.getAllUsers(); // ✅ refresh list

        // ✅ Success toast
        this.toastr.success('✅ User deleted successfully!', 'Deleted', {
          timeOut: 3000,
          positionClass: 'toast-bottom-right',
          toastClass: 'toast-success-green ngx-toastr', // custom green class
        });
      }
    });
  }
}
