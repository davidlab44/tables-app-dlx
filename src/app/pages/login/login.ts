import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { UserData } from '../../providers/user-data';
import { UserOptions } from '../../interfaces/user-options';
import { LoginService } from '../../services/login.service';
import { UserService } from '../../services/user.service';
import { ResUser } from '../../interfaces/res-user';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'page-login',
  templateUrl: 'login.html',
  styleUrls: ['./login.scss'],
})
export class LoginPage {
  login: UserOptions = { u: 'facturaelectronicaintouch@gmail.com', p: 'LAfacil123-.-' };
  submitted = false;
  cleared:boolean=false
  private API_URL = environment.apiHost;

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

  ngOnInit(){
    localStorage.clear
    console.log('ngOnInit del login')
  }

  ngAfterViewChecked() {
    localStorage.clear
    //localStorage.clear();
    //console.log('local storage cleared',localStorage.getItem('im_hr'));
  }


  onLogin(form: NgForm){
    this.loginService.login(this.login.u,this.login.p).subscribe(
      (response:any) => {
        console.log('login response:', response);
        this.retrieveData(response.result,this.login.p);
        //this.opportunities=response.result;
        //console.log('productos', this.opportunities);
      },
      (error) => {
        console.error('Login error:', error);
      }
    );
  }

  retrieveData(id:any,p:string){
    this.loginService.retrieveUserData(id,p).subscribe({
      next: (response: any) => {
        console.log('retrieveUserData ',response.result);
        if (response && response.result[0].login && response.result[0].login.length>0) {
          response.result[0].string=this.login.p;
          localStorage.setItem('myObjectKey', JSON.stringify(response.result[0]));          
          this.router.navigateByUrl('/app/tabs/schedule');
        } else {
          console.log('nothing to save in local storage in this response');
        }
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        console.log('getDrafts complete');
      }
    });
  }

  // onLogin(form: NgForm){
  //   const body = {
  //     "jsonrpc": "2.0",
  //     "method": "call",
  //     "params": {
  //       "service": "object",
  //       "method": "execute_kw",
  //       "args": [
  //         environment.db,
  //         2,
  //         "LAfacil123-.-",
  //         "sale.order",
  //         "search_read",
  //         [
  //           [["state", "=", "draft"]],  // Domain filter
  //           ["id", "name", "state"]      // Fields to retrieve
  //         ]
  //       ]
  //     },
  //     "id": 1
  //   }
  //   this.fetchUserData2(body)
  // }

  // onLogin(form: NgForm){
  //   this.loginService.login(this.login.u,this.login.p).subscribe(
  //     (response:any) => {
  //       // Handle the response here
  //       console.log('Login response:', response);
  //       if(response.result){
  //         if(response.result>0){
  //           let nuevoId: number = +response.result;
  //           if(nuevoId>0){
  //             //this.fetchUserData(response.result)
  //             this.fetchUserData(response.result,this.login.p);
  //             localStorage.setItem('errno',this.login.p);
  //           }
  //         }
  //       }
  //     },
  //     (error) => {
  //       // Handle errors
  //       console.error('Login error:', error);
  //     }
  //   );
  // }

  // fetchUserData(id: number, p : string): void {
  //   const body = {
  //     "jsonrpc": "2.0",
  //     "method": "call",
  //     "params": {
  //       "service": "object",
  //       "method": "execute_kw",
  //       "args": [
  //         environment.db,  // Nombre de la base de datos
  //         id,        // ID del usuario o token de autenticación
  //         p,         // Contraseña o clave del usuario
  //         "res.users",  // Modelo
  //         "search_read",  // Método
  //         [[["id", "=", id]], ["login", "email", "name", "company_id"]], // Campos
  //         {}
  //       ]
  //     },
  //     "id": 2
  //   };
  //   const response: any = this.fetchUserData2(body);
  // }

  async fetchUserData2(body: any): Promise<any> {
    try {
      const response = await this.http.post<any>(this.API_URL, body).toPromise();
      console.log('User Response login:', response);
      if (response && response.result[0].login && response.result[0].login.length>0) {
        response.result[0].string=this.login.p;
        localStorage.setItem('myObjectKey', JSON.stringify(response.result[0]));          
        this.router.navigateByUrl('/app/tabs/schedule');
      } else {
        console.log('nothing to save in local storage in this response');
      }
      return response; 
    } catch (error) {
      throw error;
    }
  }

  onSignup() {
    this.router.navigateByUrl('/signup');
  }

}
