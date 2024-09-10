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
  // Gets a reference to the list element
  @ViewChild('scheduleList', { static: true }) scheduleList: IonList;

  ios: boolean;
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

  // async takePicture() {
  //   const image = await Camera.getPhoto({
  //     quality: 90,
  //     allowEditing: false,
  //     resultType: CameraResultType.Uri,
  //     source: CameraSource.Camera
  //   });

  //   // La imagen capturada se puede mostrar en la interfaz
  //   this.capturedImage = image.webPath;
  //   this.imagenCapturada = this.capturedImage 

  // }

  async takePicture(imageName: string) {
    // Capture the image using the Capacitor Camera plugin
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera
    });

    // Create a new image element to load the captured image
    const img = new Image();
    img.src = image.webPath;

    // Wait for the image to load
    img.onload = async () => {
      // Create an HTML canvas to resize the image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      // Set the maximum dimensions for resizing (1920x1920)
      const MAX_DIMENSION = 1920;
      let width = img.width;
      let height = img.height;

      // Calculate the new dimensions while keeping the aspect ratio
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

      // Set canvas dimensions based on calculated values
      canvas.width = width;
      canvas.height = height;

      // Draw the image on the canvas with the new dimensions
      ctx.drawImage(img, 0, 0, width, height);

      // Convert the resized image to a base64 string with decreasing quality until the length is under 5000 characters
      let resizedImage = canvas.toDataURL('image/jpeg', 0.9); // Start with high quality
      let quality = 0.9;

      while (resizedImage.length > 5000 && quality > 0.1) {
        quality -= 0.1;
        resizedImage = canvas.toDataURL('image/jpeg', quality);
      }

      // Save the resized image with the desired image name
      this.saveImage(resizedImage, imageName);
    };

    // Display the original captured image if needed
    //this.capturedImage = image.webPath;
    //this.imagenCapturada = this.capturedImage;
  }

  // async takePicture(imageName: string) {
  //   // Capture the image using the Capacitor Camera plugin
  //   const image = await Camera.getPhoto({
  //     quality: 90,
  //     allowEditing: false,
  //     resultType: CameraResultType.Uri,
  //     source: CameraSource.Camera
  //   });
  
  //   // Create a new image element to load the captured image
  //   const img = new Image();
  //   img.src = image.webPath;
  
  //   // Wait for the image to load
  //   img.onload = () => {
  //     // Create an HTML canvas to resize the image
  //     const canvas = document.createElement('canvas');
  //     const ctx = canvas.getContext('2d');
      
  //     // Set the canvas dimensions to 1920x1920
  //     canvas.width = 1920;
  //     canvas.height = 1920;
  
  //     // Draw the image on the canvas, scaling it to fit 1920x1920
  //     ctx.drawImage(img, 0, 0, 1920, 1920);
  
  //     // Convert the resized image back to a base64 string or blob if needed
  //     const resizedImage = canvas.toDataURL('image/jpeg', 0.5); // Adjust quality if needed (0.0 to 1.0)
  
  //     // Pass the image name and the resized image as parameters
  //     this.saveImage(resizedImage, imageName);
  //   };
  
  //   // You can still display the original captured image if needed
  //   this.capturedImage = image.webPath;
  //   this.imagenCapturada = this.capturedImage;
  // }

  resizedImage: string=''
  imageName: string =''
  
  // Method to save or process the image and its name
  saveImage(resizedImage: string, imageName: string) {

    console.log('Image name:', imageName);
    console.log('Resized Image:', resizedImage);
    this.resizedImage=resizedImage
    this.imageName=imageName
    console.log('This Image name:', this.imageName);
    console.log('This Resized Image:', this.resizedImage);
  
    // You can now send the image and name to a backend service, save it locally, etc.
  }


  ngOnInit() {
    console.log('lifecycle','ngOnInit schedule')
    // this.updateSchedule();
    // this.ios = this.config.get('mode') === 'ios';
    // this.opportunityService.getUsers().subscribe(
    //   (response:any) => {
    //     // Handle the response here
    //     console.log('Professional response1:', response);
    //     console.log('Professional response2:', response);
    //     this.opportunities=response.result;
    //     console.log('Opportunity', this.opportunities);
    //   },
    //   (error) => {
    //     // Handle errors
    //     console.error('Login error:', error);
    //   }
    // );

    //this.updateSchedule();
    //this.ios = this.config.get('mode') === 'ios';
    // Retrieve the item and convert it back to boolean
    this.setSesion()
    //this.im_hr = JSON.parse(localStorage.getItem('im_hr') || 'false');
    //this.have_a_workspace = JSON.parse(localStorage.getItem('have_a_workspace') || 'false');
    console.log("login ", this.login);
    console.log("email ", this.email);
    console.log("name ", this.name);
    console.log("soy_hr ", this.soy_hr);
    console.log("im_hr ", this.im_hr);
    console.log("have_a_workspace ", this.have_a_workspace);

    this.opportunityService.getProducts().subscribe(
      (response:any) => {
        // Handle the response here
        console.log('Professional response1:', response);
        console.log('Professional response2:', response);
        this.opportunities=response.result;
        console.log('Opportunity', this.opportunities);
      },
      (error) => {
        // Handle errors
        console.error('Login error:', error);
      }
    );

  }

  ionViewWillEnter() {
    console.log('ionViewWillEnter');
  }

  ionViewDidEnter() {
    console.log('ionViewDidEnter');
    // setTimeout(() => {
    //   this.setSesion();
    // }, 5000);
    if(this.s == false){
      this.router.navigateByUrl('/login');
    }
  }

  ionViewWillLeave() {
    console.log('ionViewWillLeave');
    this.s=false
    this.im_hr=false
    this.have_a_workspace=false
    localStorage.clear
    console.log('local storage cleared',localStorage.getItem('im_hr'));

  }

  // ionViewDidLeave() {
  //   console.log('ionViewDidLeave');
  // }

  // ngOnChanges(changes: any): void {
  //   console.log('ngOnChanges', changes);
  // }

  // ngOnChanges(changes: any) {
  //   console.log('ngOnChanges: Cambios en las propiedades de entrada:', changes);
  // }

  ngDoCheck() {
    //console.log('ngDoCheck: Detección de cambios personalizada');
    this.setSesion();
  }

  // ngAfterContentInit() {
  //   console.log('ngAfterContentInit: El contenido proyectado ha sido inicializado');
  // }

  // ngAfterContentChecked() {
  //   console.log('ngAfterContentChecked: El contenido proyectado ha sido comprobado');
  // }

  // ngAfterViewInit() {
  //   console.log('ngAfterViewInit: Las vistas del componente y las vistas secundarias han sido inicializadas');
  // }

  // ngAfterViewChecked() {
  //   //puede ser
  //   console.log('ngAfterViewChecked: Las vistas del componente y las vistas secundarias han sido comprobadas');
  // }

  // ngOnDestroy() {
  //   console.log('ngOnDestroy: El componente está siendo destruido');
  // }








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

  setSesion(){
    //console.log('this.im_hr antes del if',localStorage.getItem('storedNumber'))
    //console.log('this.im_hr antes del if',localStorage.getItem('im_hr'))
    if(parseInt(localStorage.getItem('storedNumber'), 0)>0 && localStorage.getItem('im_hr')){
      this.storedNumber = parseInt(localStorage.getItem('storedNumber'), 0);
      this.login = localStorage.getItem('login');
      this.email = localStorage.getItem('email');
      this.name = localStorage.getItem('name');
      if(localStorage.getItem('im_hr')=='true'){
        this.im_hr = true;
      }else{
        this.im_hr = false;
      }
      if(localStorage.getItem('have_a_workspace') && localStorage.getItem('have_a_workspace')=='true'){
        this.have_a_workspace = true;
      }else{
        this.have_a_workspace = false;
      }
      this.s=true;
      //alert("sesion iniciada exitosamente")
    }else{
      //console.log("no se pudo iniciar sesion")
      this.s=false
      //this.clearLocalStorage()
      //this.router.navigateByUrl('/login');
    }
  }











  highlightThisOpportunity(opportunity:Opportunity){
    this.highlightedOpportunity =opportunity;
  }

  // getCreateUID(idCreaterUID: number): number{
  //   return `data:image/jpeg;base64,${base64Image}`;
  // }

  //este era el que funciono like a charm
  // getImageUrl(base64Image: string): string {
  //   return `data:image/jpeg;base64,${base64Image}`;
  // }

  updateSchedule() {
    // Close any open sliding items when the schedule updates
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
      // Prompt to remove favorite
      this.removeFavorite(slidingItem, sessionData, 'Favorite already added');
    } else {
      // Add as a favorite
      this.user.addFavorite(sessionData.name);

      // Close the open item
      slidingItem.close();

      // Create a toast
      const toast = await this.toastCtrl.create({
        header: `${sessionData.name} was successfully added as a favorite.`,
        duration: 3000,
        buttons: [{
          text: 'Close',
          role: 'cancel'
        }]
      });

      // Present the toast at the bottom of the page
      await toast.present();
    }

  }

  async removeFavorite(slidingItem: HTMLIonItemSlidingElement, sessionData: any, title: string) {
    const alert = await this.alertCtrl.create({
      header: title,
      message: 'Would you like to remove this opportunity from your favorites?',
      buttons: [
        {
          text: 'Cancel',
          handler: () => {
            // they clicked the cancel button, do not remove the session
            // close the sliding item and hide the option buttons
            slidingItem.close();
          }
        },
        {
          text: 'Remove',
          handler: () => {
            // they want to remove this session from their favorites
            this.user.removeFavorite(sessionData.name);
            this.updateSchedule();

            // close the sliding item and hide the option buttons
            slidingItem.close();
          }
        }
      ]
    });
    // now present the alert on top of all other content
    await alert.present();
  }

  // async openSocial(network: string, fab: HTMLIonFabElement) {
  //   const loading = await this.loadingCtrl.create({
  //     message: `Posting to ${network}`,
  //     duration: (Math.random() * 1000) + 500
  //   });
  //   await loading.present();
  //   await loading.onWillDismiss();
  //   fab.close();
  // }

  async openSocial(network: string, fab: HTMLIonFabElement, url: string) {
    const loading = await this.loadingCtrl.create({
      message: `Posting to ${network}`,
      duration: (Math.random() * 1000) + 500
    });
    await loading.present();
    await loading.onWillDismiss();
    fab.close();
    
    // Abre la URL en una nueva pestaña
    window.open(url, '_blank');
  }

  categoriaOptions: string[] = ['Gastronomía', 'Belleza', 'Maquillaje', 'Peinados', 'Manicure', 'Pedicure', 'Mesa', 'Bar', 'Componente Afro','Hostelería'];
  
  oportunidad = {
    categoria: '',
    servicioDomicilio: false,
    horaServicio: 'ahora mismo',
    observaciones: ''
  };

  base64Image: string = ''; // Almacena la imagen en base64
  imageCharCount: number = 0; // Almacena la longitud de la cadena base64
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
        this.base64Image = e.target.result.split(',')[1]; // Extrae la parte Base64
        this.imageCharCount = this.base64Image.length; // Calcula la longitud de la cadena
      };
      reader.readAsDataURL(file); // Convierte la imagen a base64
    }
  }

  mensaje:string =''
  // Método para publicar la oportunidad (puedes personalizar la lógica aquí)
  publicarOportunidad() {
    if(this.resizedImage && this.resizedImage.length>5){
      const extractedBase64 = this.resizedImage.split(',')[1];
      const oportunidad: ProductData = {
        "name": "Name",     // Hardcoded product name
        "list_price": 99.99,            // Hardcoded price
        "type": "consu",                // Product type (e.g., 'consu' for consumable, 'service' for services)
        "categ_id": [19, 'Manicure'],                  // Example category ID
        "description": "description", // Example description (optional)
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
    // Aquí puedes agregar la lógica para manejar el envío de datos
  }

  clearLocalStorage(): void {
    localStorage.clear();
    console.log('LocalStorage has been cleared.');
  }
  
}
