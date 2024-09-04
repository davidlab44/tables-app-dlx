import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { UserData } from '../../providers/user-data';
import { UserOptions } from '../../interfaces/user-options';
import { LoginService } from '../../services/login.service';
import { UserService } from '../../services/user.service';
import { ResUser } from '../../interfaces/res-user';

@Component({
  selector: 'page-login',
  templateUrl: 'login.html',
  styleUrls: ['./login.scss'],
})
export class LoginPage {
  login: UserOptions = { username: 'edibmxx@gmail.com', password: 'password' };
  submitted = false;

  constructor(
    public userData: UserData,
    public router: Router,
    private loginService : LoginService,
    private userService : UserService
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
          if(response.result>0){
            let nuevoId: number = +response.result;
            if(nuevoId>0){
              this.fetchUserData(response.result)
            }
          }
          
        }
      },
      (error) => {
        // Handle errors
        console.error('Login error:', error);
      }
    );
  }

  //TODO: pendiente tipar la "Login response"
  //id
  //jsonrpc
  //result
  fetchUserData(id:number){
    this.userService.fetchUserData(id,this.login.password).subscribe(
      (userDataresponse:ResUser) => {
        // Handle the response here
        console.log('User data response:', userDataresponse);
        localStorage.setItem('login', JSON.stringify(userDataresponse.login));
        localStorage.setItem('email', JSON.stringify(userDataresponse.email));
        localStorage.setItem('name', JSON.stringify(userDataresponse.name));
        localStorage.setItem('im_hr', JSON.stringify(userDataresponse.im_hr));
        localStorage.setItem('have_a_workspace', JSON.stringify(userDataresponse.have_a_workspace));
        //if(userDataresponse.result){
          // Store a text value in localStorage
          // localStorage.setItem('key1', 'This is some text data.');
          // // Store a text value in localStorage
          // localStorage.setItem('Key2', 'This is some text data.');
          // // Store a text value in localStorage
          // localStorage.setItem('Key3', 'This is some text data.');
        this.router.navigateByUrl('/app/tabs/schedule');
        //}
      },
      (error) => {
        // Handle errors
        console.error('User Data error:', error);
      }
    );
  }

  onSignup() {
    this.router.navigateByUrl('/signup');
  }
}
