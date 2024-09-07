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

  //TODO: pendiente tipar la "Login response"
  //id
  //jsonrpc
  //result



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

    this.http.post<any>('/jsonrpc', body).toPromise()
      .then((response) => {
        setTimeout(() => {
          this.message = 'Message updated after 2 seconds!';
          console.log('Execution resumed after 2 seconds');
        }, 5000); 
        // Asegúrate de que la respuesta tiene una propiedad 'name'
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
          console.log('Im_hr boolean value retrieved from localStorage:', localStorage.getItem('im_hr'));
          this.router.navigateByUrl('/app/tabs/schedule');
        } else {
          console.log('nothing to save in local storage in this response');
        }
      })
      .catch((error) => {
        // Manejo de errores
        console.error('Error fetching user data:', error);
      });
  }

  message:string=''

  // fetchUserData(id: number, password: string): Promise<ResUser> {
  //   const body = {
  //     "jsonrpc": "2.0",
  //     "method": "call",
  //     "params": {
  //         "service": "object",
  //         "method": "execute_kw",
  //         "args": [
  //             "violeta",
  //             id,
  //             password,
  //             "res.users",
  //             "search_read",
  //             [[["id", "=", id]], ["login", "email", "name", "im_hr", "have_a_workspace"]],
  //             {}
  //         ]
  //     },
  //     "id": 2
  //   }
  //   return this.http.post<ResUser>('/jsonrpc', body).toPromise();
  // }
  
  // fetchUserData(id: number) {
  //   this.userService.fetchUserData(id, this.login.password).subscribe(
  //     (userDataresponse: ResUser) => {
  //       console.log('User data response received:', userDataresponse);
  
  //       // Ensure the response is valid
  //       if (userDataresponse && userDataresponse.name) {
  //         console.log('Storing userName in localStorage:', userDataresponse.name);
  //         localStorage.setItem('userName', userDataresponse.name);
  //       } else {
  //         console.log('Invalid response or name is missing');
  //       }
  
  //       // Retrieve and log immediately
  //       const userName = localStorage.getItem('userName');
  //       console.log('Retrieved userName from localStorage:', userName ? userName : 'No userName found');
  //     },
  //     (error) => {
  //       console.error('User Data error:', error);
  //     }
  //   );
  // }
  


  // fetchUserData(id:number){
  //   this.userService.fetchUserData(id,this.login.password).subscribe(
  //     (userDataresponse:ResUser) => {
  //       console.log('User data response:', userDataresponse);
  //       // Store userDataresponse.name in local storage
  //       if (userDataresponse && userDataresponse.name) {
  //         localStorage.setItem('userName', userDataresponse.name);
  //         console.log('User name stored in local storage');
  //       }
  //       const userName = localStorage.getItem('userName');
  //       if (userName) {
  //         console.log('Retrieved userName:', userName);
  //       } else {
  //         console.log('No userName found in local storage.');
  //       }
  //       // In browser console
  //       localStorage.setItem('testKey', 'testValue');
  //       console.log(localStorage.getItem('testKey')); // Should output 'testValue'
  //       //this.router.navigateByUrl('/app/tabs/schedule');
  //     },
  //     (error) => {
  //       // Handle errors
  //       console.error('User Data error:', error);
  //     }
  //   );
  // }

  onSignup() {
    this.router.navigateByUrl('/signup');
  }





  // fetchUserData(id:number){
  //   this.userService.fetchUserData(id,this.login.password).subscribe(
  //     (userDataresponse:ResUser) => {
  //       console.log('User data response:', userDataresponse);
  //       if (userDataresponse && userDataresponse.name) {
  //         localStorage.setItem('userName', userDataresponse.name);
  //         console.log('User name stored in local storage');
  //       }
  //       const userName = localStorage.getItem('userName');
  //       if (userName) {
  //         console.log('Retrieved userName:', userName);
  //       } else {
  //         console.log('No userName found in local storage.');
  //       }
  //     },
  //     (error) => {
  //       console.error('User Data error:', error);
  //     }
  //   );
  // }

}
