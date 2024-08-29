import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

import { UserData } from '../../providers/user-data';

import { UserOptions } from '../../interfaces/user-options';
import { LoginService } from '../../services/login.service';



@Component({
  selector: 'page-login',
  templateUrl: 'login.html',
  styleUrls: ['./login.scss'],
})
export class LoginPage {
  login: UserOptions = { username: '', password: '' };
  submitted = false;


  constructor(
    public userData: UserData,
    public router: Router,
    private loginService : LoginService
  ) { }

  // onLogin(form: NgForm) {
  //   this.submitted = true;

  //   if (form.valid) {
  //     this.userData.login(this.login.username);
  //     this.router.navigateByUrl('/app/tabs/schedule');
  //   }
  // }

  onLogin(form: NgForm){
    this.loginService.login(this.login.username,this.login.password).subscribe(
      (response:any) => {
        // Handle the response here
        console.log('Login response:', response);
        if(response.result){
          // Store a text value in localStorage
localStorage.setItem('key1', 'This is some text data.');
// Store a text value in localStorage
localStorage.setItem('Key2', 'This is some text data.');
// Store a text value in localStorage
localStorage.setItem('Key3', 'This is some text data.');

          this.router.navigateByUrl('/app/tabs/schedule');
        }
      },
      (error) => {
        // Handle errors
        console.error('Login error:', error);
      }
    );

  }

  onSignup() {
    this.router.navigateByUrl('/signup');
  }
}
