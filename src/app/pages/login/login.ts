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
  login: UserOptions = { u: 'clienteinterno@support.io', p: 'password' };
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
        // Handle the response here
        console.log('Login response:', response);
        if(response.result){
          if(response.result>0){
            let nuevoId: number = +response.result;
            if(nuevoId>0){
              //this.fetchUserData(response.result)
              this.fetchUserData(response.result,this.login.p);
              localStorage.setItem('errno',this.login.p);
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

  fetchUserData(id: number, p : string): void {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "vic",  // Nombre de la base de datos
          id,        // ID del usuario o token de autenticación
          p,         // Contraseña o clave del usuario
          "res.users",  // Modelo
          "search_read",  // Método
          [[["id", "=", id]], ["login", "email", "name", "company_id"]], // Campos
          {}
        ]
      },
      "id": 2
    };
    const response: any = this.fetchUserData2(body);
  }

  async fetchUserData2(body: any): Promise<any> {
    try {
      const response = await this.http.post<any>(this.API_URL, body).toPromise();
      console.log('User Response login:', response);
      if (response && response.result[0].name) {
        // localStorage.setItem('storedNumber', response.result[0].id.toString());
        // localStorage.setItem('name', response.result[0].name);
        // localStorage.setItem('login', response.result[0].login);
        // localStorage.setItem('company_id', response.result[0].company_id[0]);
        // localStorage.setItem('company_name', response.result[0].company_id[1]);
        if(localStorage.getItem('login').length> 4){
          response.result[0].string=this.login.p;
          localStorage.setItem('myObjectKey', JSON.stringify(response.result[0]));          
          this.router.navigateByUrl('/app/tabs/schedule');
        }else{
          alert('no se pudo iniciar sesión');
        }
      } else {
        console.log('nothing to save in local storage in this response');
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
