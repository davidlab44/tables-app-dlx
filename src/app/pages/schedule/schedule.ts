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

@Component({
  selector: 'page-schedule',
  templateUrl: 'schedule.html',
  styleUrls: ['./schedule.scss'],
})
export class SchedulePage implements OnInit,ViewWillEnter,ViewDidEnter,ViewWillLeave {
  @ViewChild('scheduleList', { static: true }) scheduleList: IonList;

  ios: boolean;
  patientData: boolean =false;
  dayIndex = 0;
  queryText = '';
  segment = 'all';
  excludeTracks: any = [];
  shownSessions: any = [];
  groups: any = [];
  confDate: string;
  showSearchbar: boolean;
  opportunities: Opportunity[] = [];
  login:string = '';
  name:string = '';
  s:boolean = false;
  storedNumber:number =0;
  cid:string='';
  cname:string='';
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
  solicitudesEnviadas:number=0
  capturedImage: string | undefined;
  imagenCapturada:string = ''; 

  constructor(
    public alertCtrl: AlertController,
    public confData: ConferenceData,
    public loadingCtrl: LoadingController,
    public modalCtrl: ModalController,
    public router: Router,
    public routerOutlet: IonRouterOutlet,
    public toastCtrl: ToastController,
    public user: UserData,
    public config: Config,
    private opportunityService: OpportunityService
  ) { }

  async takePicture(imageName: string) {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera
    });

    const img = new Image();
    img.src = image.webPath;

    img.onload = async () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      const MAX_DIMENSION = 1920;
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > MAX_DIMENSION) {
          height *= MAX_DIMENSION / width;
          width = MAX_DIMENSION;
        }
      } else {
        if (height > MAX_DIMENSION) {
          width *= MAX_DIMENSION / height;
          height = MAX_DIMENSION;
        }
      }

      canvas.width = width;
      canvas.height = height;

      ctx.drawImage(img, 0, 0, width, height);

      let resizedImage = canvas.toDataURL('image/jpeg', 0.9);
      let quality = 0.9;

      while (resizedImage.length > 5000 && quality > 0.1) {
        quality -= 0.1;
        resizedImage = canvas.toDataURL('image/jpeg', quality);
      }
      this.saveImage(resizedImage, imageName);
    };
  }

  resizedImage: string=''
  imageName: string =''
  
  saveImage(resizedImage: string, imageName: string) {

    console.log('Image name:', imageName);
    console.log('Resized Image:', resizedImage);
    this.resizedImage=resizedImage
    this.imageName=imageName
    console.log('This Image name:', this.imageName);
    console.log('This Resized Image:', this.resizedImage);
  }


  ngOnInit() {
    //console.log('lifecycle','ngOnInit schedule')
    //this.setSesion()
    this.opportunityService.getProducts(2,'LAfacil123-.-').subscribe(
      (response:any) => {
        console.log('productos response:', response);
        this.opportunities=response.result;
        console.log('productos', this.opportunities);
      },
      (error) => {
        console.error('Login error:', error);
      }
    );

  }

  ionViewWillEnter() {
    console.log('ionViewWillEnter');
  }

  ionViewDidEnter() {
    this.setSesion();
    // console.log('ionViewDidEnter');
    // if(this.s == false){
    //   alert('fuera!')
    //   //this.router.navigateByUrl('/login');
    // }
  }

  ionViewWillLeave() {
    console.log('ionViewWillLeave');
    //this.s=false
    //localStorage.clear
    //console.log('local storage cleared');
  }

  ngDoCheck() {
    //this.setSesion();
  }

  aplicar(){
    alert("su solicitud ha sido enviada");
    this.highlightedOpportunity = {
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
    this.solicitudesEnviadas++
  }

  storedObject:any;

  setSesion(){
    const storedObject = localStorage.getItem('myObjectKey');
    if (storedObject) {
      const myObject = JSON.parse(storedObject);
      
      console.log(myObject);
      this.storedObject=myObject;
      console.log('stored Object',this.storedObject)
    }
    

    if(this.storedObject && parseInt(this.storedObject.id, 0)+0 >0){
      // this.retrievedNumber = parseInt(localStorage.getItem('storedNumber'), 0);
      // this.retrievedString = localStorage.getItem('storedString');
      // this.login = localStorage.getItem('login');
      // this.email = localStorage.getItem('email');
      // this.name = localStorage.getItem('name');
      // if(localStorage.getItem('im_hr')=='true'){
      //   this.im_hr = true;
      // }else{
      //   this.im_hr = false;
      // }
      // if(localStorage.getItem('have_a_workspace') && localStorage.getItem('have_a_workspace')=='true'){
      //   this.have_a_workspace = true;
      // }else{
      //   this.have_a_workspace = false;
      // }
    }else{
      //alert('no se pudo recuperar local storage    storedNumber = '+storedObject)
      this.router.navigateByUrl('/login');
    }
  }

  highlightThisOpportunity(opportunity:Opportunity){
    this.highlightedOpportunity =opportunity;
  }

  updateSchedule() {
    if (this.scheduleList) {
      this.scheduleList.closeSlidingItems();
    }

    this.confData.getTimeline(this.dayIndex, this.queryText, this.excludeTracks, this.segment).subscribe((data: any) => {
      this.shownSessions = data.shownSessions;
      this.groups = data.groups;
    });
  }

  async presentFilter() {
    const modal = await this.modalCtrl.create({
      component: ScheduleFilterPage,
      presentingElement: this.routerOutlet.nativeEl,
      componentProps: { excludedTracks: this.excludeTracks }
    });
    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data) {
      this.excludeTracks = data;
      this.updateSchedule();
    }
  }

  async addFavorite(slidingItem: HTMLIonItemSlidingElement, sessionData: any) {
    if (this.user.hasFavorite(sessionData.name)) {
      this.removeFavorite(slidingItem, sessionData, 'already added');
    } else {
      this.user.addFavorite(sessionData.name);

      slidingItem.close();

      const toast = await this.toastCtrl.create({
        header: `${sessionData.name} was successfully added.`,
        duration: 3000,
        buttons: [{
          text: 'Close',
          role: 'cancel'
        }]
      });

      await toast.present();
    }

  }

  async removeFavorite(slidingItem: HTMLIonItemSlidingElement, sessionData: any, title: string) {
    const alert = await this.alertCtrl.create({
      header: title,
      message: 'Would you like to remove this product from your favorites?',
      buttons: [
        {
          text: 'Cancel',
          handler: () => {
            slidingItem.close();
          }
        },
        {
          text: 'Remove',
          handler: () => {
            this.user.removeFavorite(sessionData.name);
            this.updateSchedule();

            slidingItem.close();
          }
        }
      ]
    });
    await alert.present();
  }

  async openSocial(network: string, fab: HTMLIonFabElement, url: string) {
    const loading = await this.loadingCtrl.create({
      message: `Posting to ${network}`,
      duration: (Math.random() * 1000) + 500
    });
    await loading.present();
    await loading.onWillDismiss();
    fab.close();
    
    window.open(url, '_blank');
  }

  categoriaOptions: string[] = ['Gastronomía', 'Belleza', 'Maquillaje', 'Peinados', 'Manicure', 'Pedicure', 'Mesa', 'Bar', 'Componente Afro','Hostelería'];
  
  oportunidad = {
    categoria: '',
    servicioDomicilio: false,
    horaServicio: 'ahora mismo',
    observaciones: ''
  };

  base64Image: string = ''; 
  imageCharCount: number = 0; 
  imageCapturadaSize: number = 0;

  getImageUrl(base64Image: string): string {
    this.imageCapturadaSize = base64Image.length; 
    return `data:image/jpeg;base64,${base64Image}`;
  }

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.base64Image = e.target.result.split(',')[1];
        this.imageCharCount = this.base64Image.length;
      };
      reader.readAsDataURL(file);
    }
  }

  mensaje:string =''
  publicarOportunidad() {
    if(this.resizedImage && this.resizedImage.length>5){
      const extractedBase64 = this.resizedImage.split(',')[1];
      const oportunidad: ProductData = {
        "name": "Name",
        "list_price": 99.99,
        "type": "consu",                // Product type (e.g., 'consu' for consumable, 'service' for services)
        "categ_id": [19, 'Manicure'],  
        "description": "description",
        "resizedImage": extractedBase64
      }
      console.log('object to send:', this.oportunidad);
      this.opportunityService.createProduct(oportunidad).subscribe(
        (response:any) => {
          alert('OPortunidad creada:'+ JSON.stringify(response));
          this.mensaje=JSON.stringify(response)
          this.oportunidad.observaciones=''
          this.oportunidad.servicioDomicilio=false
          this.oportunidad.categoria='Seleccionar categoria'
        },
        (error) => {
          alert('Error:'+ error);
        }
      );
    }else{
      alert("no se ha encontrado ninguna foto")
    }
  }

  clearLocalStorage(): void {
    localStorage.clear();
    console.log('LocalStorage has been cleared.');
  }
  
}
