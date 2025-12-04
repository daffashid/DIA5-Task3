import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
constructor(private authService: AuthService, private router: Router) {
  this.checkAuth();
 }

private newUser = { username: 'newuser', email: 'new@example.com', name: { firstname: 'New', lastname: 'User' } };
private updatedData = { username: 'updateduser', email: 'update@example.com' };
users: any[]=[];

ngOnInit() {
  this.authService.getUser().subscribe((data: any) => {
    this.users = data;
  }); 
  }

postUser() {
  this.authService.addUser(this.newUser).subscribe({
      next: (response) => {
        const temp = { ...this.newUser, id: this.users.length + 1 };
        this.users.push(temp);
        console.log('Pengguna berhasil ditambahkan:', response);
        },
          error: (err) => {
          console.error('Gagal menambah pengguna:', err);
      }
  });
}

updateUser(id: number) {
  this.authService.updateUser(id, this.updatedData).subscribe({
    next: (response) => {
      const index = this.users.findIndex(u => u.id === id);
      if (index !== -1) {
        this.users[index] = { ...this.users[index], ...this.updatedData };
      }
      console.log('Pengguna berhasil diperbarui:', response);
      },
        error: (err) => {
        console.error('Gagal memperbarui pengguna:', err);
    }
  });
}

deleteUser(id: number) {
  this.authService.deleteUser(id).subscribe({
    next: (response) => {
      this.users = this.users.filter(u => u.id !== id);          
      console.log('Pengguna berhasil dihapus:', response);
      },
        error: (err) => {
        console.error('Gagal menghapus pengguna:', err);
    }
  });
}

login(){
  localStorage.setItem('token','dummy-token');
  return this.router.navigate(['']);
}

checkAuth(){
  if(localStorage.getItem('token')){
    this.router.navigate(['']);
  }
}

}
