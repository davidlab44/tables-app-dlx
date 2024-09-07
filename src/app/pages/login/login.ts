import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { UserData } from '../../providers/user-data';
import { UserOptions } from '../../interfaces/user-options';
import { LoginService } from '../../services/login.service';
import { UserService } from '../../services/user.service';
import { ResUser } from '../../interfaces/res-user';
import { HttpClient } from '@angular/common/http';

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
    private userService : UserService,
    private http: HttpClient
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
              //this.fetchUserData(response.result)
              this.fetchUserData(response.result,this.login.password);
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

  fetchUserData(id: number, password: string): void {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "violet",
          6,
          'password',
          "res.users",
          "search_read",
          [[["id", "=", 6]], ["login", "email", "name", "im_hr", "have_a_workspace"]],
          {}
        ]
      },
      "id": 2
    };
    const response: any = this.fetchUserData2(body);
  }

  async fetchUserData2(body: any): Promise<any> {
    try {
      const response = await this.http.post<any>('/jsonrpc', body).toPromise();
      console.log('User Response:', response);
      console.log('User Response:', response);
      console.log('User Response:', response.result[0].name);
        if (response && response.result[0].name) {
          localStorage.setItem('storedNumber', response.result[0].id.toString());
          localStorage.setItem('name', response.result[0].name);
          localStorage.setItem('login', response.result[0].login);
          localStorage.setItem('email', response.result[0].email);
          if(response.result[0].im_hr){
            localStorage.setItem('im_hr', 'true');
          }
          if(response.result[0].have_a_workspace){
            localStorage.setItem('have_a_workspace', 'true');
          }
          console.log('User name retrieved from localStorage:', localStorage.getItem('name'));
          console.log('Im_hr boolean value retrieved from localStorage1:', localStorage.getItem('im_hr'));
          this.router.navigateByUrl('/app/tabs/schedule');
        } else {
          console.log('nothing to save in local storage in this response');
          //this.router.navigateByUrl('/app/tabs/schedule');
        }
      return response; // Devuelve la respuesta
    } catch (error) {
      // Manejo de errores
      console.error('Error fetching user data:', error);
      throw error; // Lanza el error para que el llamador pueda manejarlo
    }
  }

  onSignup() {
    this.router.navigateByUrl('/signup');
  }

}
