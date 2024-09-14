import { Component, ViewChild, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, IonList, IonRouterOutlet, LoadingController, ModalController, ToastController, Config } from '@ionic/angular';
import { ScheduleFilterPage } from '../schedule-filter/schedule-filter';
import { ConferenceData } from '../../providers/conference-data';
import { UserData } from '../../providers/user-data';
import { Opportunity, ProductData } from '../../interfaces/opportunity';
import { OpportunityService } from '../../services/opportunity.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { ViewWillEnter, ViewDidEnter, ViewWillLeave } from '@ionic/angular';
import { Patient } from '../../interfaces/patient';

@Component({
  selector: 'page-speaker-list',
  templateUrl: 'speaker-list.html',
  styleUrls: ['./speaker-list.scss'],
})
export class SpeakerListPage implements OnInit,ViewWillEnter,ViewDidEnter,ViewWillLeave {
  
  speakers: any[] = [];
  ios:boolean=false;
  showSearchbar: boolean=false;
  queryText = '';
  isPatientFilled: boolean =false;
  dayIndex = 0;
  segment = 'all';
  excludeTracks: any = [];
  shownSessions: any = [];
  groups: any = [];
  confDate: string;
  mixes: Opportunity[] = [];
  mix:Opportunity = {
    id: 0,
    name: '',
    description: '',
    create_uid:[0,''],
    categ_id:[0,''],
    default_code: false,
    list_price: 0,
    qty_available: 0,
    image_1920:false
  }
  mixVisibility:boolean=false;
  filteredMixes: Opportunity[] = [];
  login:string = '';
  email:string = '';
  name:string = '';
  soy_hr:boolean = false;
  im_hr:boolean = false;
  s:boolean = false;
  have_a_workspace:boolean = false;
  storedNumber:number =0
  highlightedOpportunity:Opportunity = {
    id: 0,
    name: '',
    description: '',
    create_uid:[0,''],
    categ_id:[0,''],
    default_code: false,
    list_price: 0,
    qty_available: 0,
    image_1920:false
  }

  patient:Patient = {
    name: '',
    type: 1,
    bed: '',
    dni: '',
  }

  solicitudesEnviadas:number=0

  capturedImage: string | undefined;
  imagenCapturada:string = ''; 
  variantssss:number =0

  constructor(public confData: ConferenceData,private opportunityService: OpportunityService) {}

  david(){
    console.log("paso ",this.variantssss++)
    // if(this.patient.name.length>2 && this.patient.bed.length>0 && this.patient.dni.length>0){
    //   this.isPatientFilled=true;
    // }else{
    //   alert('faltan datos importantes!')
    // }
  }
  
  filterProducts(event: KeyboardEvent){
    console.log('event value',(event.target as HTMLInputElement).value)
    const filterName = (event.target as HTMLInputElement).value; 
    // Replace 'ProductName' with the desired product name or part of it
    // Filtering the products array by a name that contains the filterName (case-insensitive)
    const filteredProducts = this.mixes.filter((product) => 
      product.name.toLowerCase().includes(filterName.toLowerCase())
    );
    // `filteredProducts` now contains products whose names include the specified string
    this.filteredMixes=filteredProducts;
  }

  ionViewWillLeave(): void {
    //throw new Error('Method not implemented.');
  }

  ionViewWillEnter(): void {
    //throw new Error('Method not implemented.');
  }

  ngOnInit() {
    console.log("login speaker-list.ts", localStorage.getItem('login'));
    console.log("email speaker-list.ts", localStorage.getItem('email'));
    console.log("name speaker-list.ts", localStorage.getItem('name'));
    this.getRemoteProducts();
  }

  getRemoteProducts(){
    this.opportunityService.getProductTypeConsumable(2,'LAfacil123-.-').subscribe(
      (response:any) => {
        console.log('productos consu response:', response);
        this.mixes=response.result;
        console.log('productos consu', this.mixes);
        this.filteredMixes=this.mixes;
        this.getvehicles();
      },
      (error) => {
        console.error('productos-error:', error);
      }
    );
  }

  setMixAtributes(mix:any){
    this.mix=mix;
    console.log('mix name',mix.name);
    this.filteredMixes = this.mixes;
    this.mixVisibility=true;
  }

  setPedido(){
    this.mix = {
      id: 0,
      name: '',
      description: '',
      create_uid:[0,''],
      categ_id:[0,''],
      default_code: false,
      list_price: 0,
      qty_available: 0,
      image_1920:false
    }
    this.mixVisibility=false;
  }

  ionViewDidEnter() {
    //pendiente por comentar esto es del proyecto anterior
    this.confData.getSpeakers().subscribe((speakers: any[]) => {
      this.speakers = speakers;
    });
  }

  highlightThisOpportunity(opportunity:Opportunity){
    this.highlightedOpportunity =opportunity;
    console.log("prueba")
  }

}
