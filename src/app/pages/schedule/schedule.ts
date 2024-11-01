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
import { PosOrderService } from '../../services/pos-order.service';
import { StringDecoder } from 'string_decoder';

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
    private opportunityService: OpportunityService,
    private posOrderLineService:PosOrderService
  ) { }

  ngOnInit() {
    
  }

  ionViewWillEnter() {
    console.log('ionViewWillEnter');
  }

  ionViewDidEnter() {
    this.setSesion();
    
  }

  ionViewWillLeave() {
    console.log('ionViewWillLeave');
  }

  ngDoCheck() {
    //this.setSesion();
  }

  storedObject:any;
  setSesion(){
    const storedObject = localStorage.getItem('myObjectKey');
    if (storedObject) {
      const myObject = JSON.parse(storedObject);
      //console.log(myObject);
      this.storedObject=myObject;
      console.log('stored Object',this.storedObject)
    }
    if(this.storedObject.id>0,this.storedObject.string.length>0){
      this.getDrafts();
    }else{
      this.router.navigateByUrl('/login');
    }
  }

  // setSesion(){
  //   const storedObject = localStorage.getItem('myObjectKey');
  //   if (storedObject) {
  //     const myObject = JSON.parse(storedObject);
      
  //     //console.log(myObject);
  //     this.storedObject=myObject;
  //     console.log('stored Object',this.storedObject)
  //   }
  //   if(this.storedObject && parseInt(this.storedObject.id, 0)+0 >0){
  //   }else{
  //     this.router.navigateByUrl('/login');
  //   }
  // }

  drafts: any[] = [];

  getDrafts(){
    this.posOrderLineService.getDrafts(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        this.drafts=response.result;
        console.log('getDrafts ',response);
        this.getSaleOrderLines();
        //this.getMrpBomLines();
        //this.getMrpBoms();
        //this.modelA = response.result;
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

  serverSaleOrderLineList:any[]=[];
  pendingPosOrders:any[]=[];

  getSaleOrderLines(){
    this.posOrderLineService.getTodayPosOrderLines(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        this.serverSaleOrderLineList=response.result;
        console.log('getTodayPosOrderLines response : ',response);
        this.getDrinks();
        // response.result.forEach((bomLine, indice) => {
        //   //console.log(`Índice: ${indice}, bomLine: ${bomLine}`);
        //   if(bomLine.bom_id[0]==item.id){
        //   }
        // });
        //console.log('getAllSaleOrderLines: ',this.serverSaleOrderLineList);
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        //console.log('getDrafts complete');
      }
    });
  }

  modifiedServerSaleOrderLineList:any[]=[];

  //drinks: any[] = [];
  pol:any

  getDrinks(){
    let elementId1:any
    this.pol={};
    this.modifiedServerSaleOrderLineList=[]
    this.opportunityService.getDrinks(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        //this.serverSaleOrderLineList
        //this.serverSaleOrderLineList=response.result;
        console.log('getDrinks response : ',response);
        const contador=0;

        this.serverSaleOrderLineList.forEach((pol, indx) => {
          if(pol.notice=='sent'){
            // this.removeLine(this.drafts[pol.order_id[0]].lines,pol.id)
            //obtener del objeto drafts el elemento con id 1 o el pol.order_id[0] actual
            //elementId1 = this.drafts.find(item => item.id === pol.order_id[0]);
            this.removeLine(pol.order_id[0],pol.id)
          }
        });
      

        //separar bebidas y comidas
        this.serverSaleOrderLineList.forEach((posOrderLine, ind) => {
          posOrderLine.isbar=false;
          response.result.forEach((bebida, indice) => {
            //console.log(`Índice: ${indice}, bomLine: ${bomLine}`);
            if(posOrderLine.product_id[0]==bebida.id){
              posOrderLine.isBar = true;
            }
            this.pol=posOrderLine
            console.log(this.pol)
          });
          this.modifiedServerSaleOrderLineList.push(this.pol);
        });
        
        console.log('modifiedServerSaleOrderLineList: ',this.modifiedServerSaleOrderLineList);
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        //console.log('getDrafts complete');
      }
    });
  }
  
  isLinePresent(draftLines: any[], line: any): boolean {
    return draftLines.some(draftLine => draftLine.id === line.id);
  }

  // Method to remove a line and return the modified array
  removeLine(draftId: number, line: any){
    this.drafts.forEach((draft, index) => {
      if(draft.id==draftId){
        draft.lines= draft.lines.filter(draftLine => draftLine.id !== line.id);
      }
    });
  }

  // removeLine(lineId: number): boolean {
  //   const isPresent = this.drafts.lines.includes(lineId);
  //   if (isPresent) {
  //       this.drafts.lines = this.drafts.lines.filter(id => id !== lineId);
  //   }
  //   return isPresent;
  // }

  // isLineIdPresent(lineId: number): boolean {
  //   return this.drafts.lines.includes(lineId);
  // }

  updatePosOrderLinesState(draft:any){
    console.log("draft pasada",draft)
    this.posOrderLineService.updatePosOrderLinesState(this.storedObject.id,this.storedObject.string,draft.lines).subscribe({
      next: (response: any) => {
        console.log('updatePosOrderLinesState response : ',response);
        this.getDrafts();
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        //console.log('getDrafts complete');
      }
    });
  }


  // updatePosOrderState(draft:any){
  //   console.log("draft pasada",draft)
  //   this.posOrderLineService.updatePosOrderState(this.storedObject.id,this.storedObject.string,draft.id).subscribe({
  //     next: (response: any) => {
  //       console.log('updatePosOrderLinesState response : ',response);
        
  //     },
  //     error: (error: any) => {
  //       //alert('Error: ' + error);
  //       console.log('Error: ' + error);
  //     },
  //     complete: () => {
  //       //console.log('getDrafts complete');
  //     }
  //   });
  // }

  

  // drinks: any[] = [];

  // getDrinks(){
  //   this.opportunityService.getDrinks(this.storedObject.id,this.storedObject.string).subscribe({
  //     next: (response: any) => {
  //       // this.drafts=response.result;
  //       // console.log('getDrinks ',response);
  //       //this.getSaleOrderLines();
  //       //this.getMrpBomLines();
  //       //this.getMrpBoms();
  //       //this.modelA = response.result;
  //     },
  //     error: (error: any) => {
  //       //alert('Error: ' + error);
  //       console.log('Error: ' + error);
  //     },
  //     complete: () => {
  //       console.log('getDrinks complete');
  //     }
  //   });
  // }


  // highlightThisOpportunity(opportunity:Opportunity){
  //   this.highlightedOpportunity =opportunity;
  // }

  updateSchedule() {
    if (this.scheduleList) {
      this.scheduleList.closeSlidingItems();
    }

    this.confData.getTimeline(this.dayIndex, this.queryText, this.excludeTracks, this.segment).subscribe((data: any) => {
      this.shownSessions = data.shownSessions;
      this.groups = data.groups;
    });
  }

  // async presentFilter() {
  //   const modal = await this.modalCtrl.create({
  //     component: ScheduleFilterPage,
  //     presentingElement: this.routerOutlet.nativeEl,
  //     componentProps: { excludedTracks: this.excludeTracks }
  //   });
  //   await modal.present();

  //   const { data } = await modal.onWillDismiss();
  //   if (data) {
  //     this.excludeTracks = data;
  //     this.updateSchedule();
  //   }
  // }

  // async addFavorite(slidingItem: HTMLIonItemSlidingElement, sessionData: any) {
  //   if (this.user.hasFavorite(sessionData.name)) {
  //     this.removeFavorite(slidingItem, sessionData, 'already added');
  //   } else {
  //     this.user.addFavorite(sessionData.name);

  //     slidingItem.close();

  //     const toast = await this.toastCtrl.create({
  //       header: `${sessionData.name} was successfully added.`,
  //       duration: 3000,
  //       buttons: [{
  //         text: 'Close',
  //         role: 'cancel'
  //       }]
  //     });

  //     await toast.present();
  //   }

  // }

  // async removeFavorite(slidingItem: HTMLIonItemSlidingElement, sessionData: any, title: string) {
  //   const alert = await this.alertCtrl.create({
  //     header: title,
  //     message: 'Would you like to remove this product from your favorites?',
  //     buttons: [
  //       {
  //         text: 'Cancel',
  //         handler: () => {
  //           slidingItem.close();
  //         }
  //       },
  //       {
  //         text: 'Remove',
  //         handler: () => {
  //           this.user.removeFavorite(sessionData.name);
  //           this.updateSchedule();

  //           slidingItem.close();
  //         }
  //       }
  //     ]
  //   });
  //   await alert.present();
  // }

  // async openSocial(network: string, fab: HTMLIonFabElement, url: string) {
  //   const loading = await this.loadingCtrl.create({
  //     message: `Posting to ${network}`,
  //     duration: (Math.random() * 1000) + 500
  //   });
  //   await loading.present();
  //   await loading.onWillDismiss();
  //   fab.close();
    
  //   window.open(url, '_blank');
  // }

  // categoriaOptions: string[] = ['Gastronomía', 'Belleza', 'Maquillaje', 'Peinados', 'Manicure', 'Pedicure', 'Mesa', 'Bar', 'Componente Afro','Hostelería'];
  
  // oportunidad = {
  //   categoria: '',
  //   servicioDomicilio: false,
  //   horaServicio: 'ahora mismo',
  //   observaciones: ''
  // };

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

  // mensaje:string =''
  // publicarOportunidad() {
  //   if(this.resizedImage && this.resizedImage.length>5){
  //     const extractedBase64 = this.resizedImage.split(',')[1];
  //     const oportunidad: ProductData = {
  //       "name": "Name",
  //       "list_price": 99.99,
  //       "type": "consu",                // Product type (e.g., 'consu' for consumable, 'service' for services)
  //       "categ_id": [19, 'Manicure'],  
  //       "description": "description",
  //       "resizedImage": extractedBase64
  //     }
  //     console.log('object to send:', this.oportunidad);
  //     this.opportunityService.createProduct(oportunidad).subscribe(
  //       (response:any) => {
  //         alert('OPortunidad creada:'+ JSON.stringify(response));
  //         this.mensaje=JSON.stringify(response)
  //         this.oportunidad.observaciones=''
  //         this.oportunidad.servicioDomicilio=false
  //         this.oportunidad.categoria='Seleccionar categoria'
  //       },
  //       (error) => {
  //         alert('Error:'+ error);
  //       }
  //     );
  //   }else{
  //     alert("no se ha encontrado ninguna foto")
  //   }
  // }

  clearLocalStorage(): void {
    localStorage.clear();
    console.log('LocalStorage has been cleared.');
  }
  
}
