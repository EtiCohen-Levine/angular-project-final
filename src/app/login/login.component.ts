import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { FormsModule } from '@angular/forms'; // ייבוא FormsModule
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf], // ודא ש-FormsModule נמצא כאן
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  userpassword = '';
  loginError = false;

  constructor(private authService: AuthService, private router: Router) { }

 onSubmit() {
  const user = this.authService.login(this.username, this.userpassword);

  if (user) {
    const role = user.role;
    this.loginError = false;
    console.log('הכניסה אושרה המשתמש הוא', role);
    if (role === 'teacher') {
      this.router.navigate(['/lessons']);
    } else if (role === 'secretary') {
      this.router.navigate(['/registers']);
    } else if (role === 'registrant') {
      
      this.router.navigate(['/registers']); // <--- הנתיב שבו נמצאת טבלת הרישומים
    }
  } else {
    this.loginError = true;
    console.log('הכניסה נכשלה בעקבות שם משתמש או סיסמא שגויים');
  }
}}