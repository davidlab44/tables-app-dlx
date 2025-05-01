import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, IonList, LoadingController, ModalController, ToastController, Config } from '@ionic/angular';
import { ConferenceData } from '../../providers/conference-data';
import { UserData } from '../../providers/user-data';
import { OpportunityService } from '../../services/opportunity.service';
import { PosOrderService } from '../../services/pos-order.service';

@Component({
  selector: 'page-schedule',
  templateUrl: 'schedule.html',
  styleUrls: ['./schedule.scss'],
})
export class SchedulePage {
  @ViewChild('scheduleList', { static: true }) scheduleList: IonList;

  ios: boolean;
  segment = 'all';
  showSearchbar: boolean;
  opportunities = [];
  storedObject: any;
  posOrders: any[] = [];
  posOrderLineList: any[] = [];
  pendingCommands: any[] = [];
  deliveredList: any[] = [];
  bebidasList: any[] = [];
  maxQtyDeliveredItems: any[] = [];
  queryText:any

  constructor(
    public alertCtrl: AlertController,
    public confData: ConferenceData,
    public loadingCtrl: LoadingController,
    public modalCtrl: ModalController,
    public router: Router,
    public toastCtrl: ToastController,
    public user: UserData,
    public config: Config,
    private opportunityService: OpportunityService,
    private posOrderService: PosOrderService
  ) {}

  updateSchedule(){}

  ionViewDidEnter() {
    this.setSesion();
  }

  setSesion() {
    const storedData = localStorage.getItem('myObjectKey');
    if (storedData) {
      this.storedObject = JSON.parse(storedData);
    }

    if (this.storedObject?.id && this.storedObject?.string) {
      this.retrieveAllData();
      setInterval(() => this.retrieveAllData(), 25000);
    } else {
      this.router.navigateByUrl('/login');
    }
  }

  retrieveAllData() {
    this.getLast24HoursPosOrders();
  }

  getLast24HoursPosOrders() {
    this.posOrderService.getLast24HoursPosOrders(this.storedObject.id, this.storedObject.string).subscribe({
      next: response => {
        this.posOrders = response.result;
        this.getLast24HoursPosOrderLines();
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }

  getLast24HoursPosOrderLines() {
    this.posOrderService.getLast24HoursPosOrderLines(this.storedObject.id, this.storedObject.string).subscribe({
      next: response => {
        this.posOrderLineList = response.result;
        this.getDrinks();
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }

  getDrinks() {
    this.opportunityService.getDrinks(this.storedObject.id, this.storedObject.string).subscribe({
      next: response => {
        this.bebidasList = response.result;
        this.getPosOrderLineDeliveredList();
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }

  getPosOrderLineDeliveredList() {
    this.posOrderService.getPosOrderLineDeliveredList(this.storedObject.id, this.storedObject.string).subscribe({
      next: response => {
        this.deliveredList = response.result;
        this.processOrders();
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }

  private processOrders() {
    this.pendingCommands = [];
    
    this.posOrderLineList.forEach(polItem => {
      polItem.isBar = !!this.bebidasList.find(beer => beer.id === polItem.product_id[0]);
      
      const order = this.posOrders.find(item => item.id === polItem.order_id[0]);
      polItem.mesa = order?.table_id[0] || null;
      console.log("stop")
      
      this.findMaxQtyDelivered(polItem.order_id[0], polItem.product_id[0]);
      this.calculatePendingCommands(polItem);
    });
  }

  private findMaxQtyDelivered(orderId: number, productId: number) {
    this.maxQtyDeliveredItems = this.deliveredList
      .filter(item => item.order_id === orderId && item.product_id === productId)
      .sort((a, b) => b.qty - a.qty);
  }

  private calculatePendingCommands(polItem: any) {
    const maxDelivered = this.maxQtyDeliveredItems[0]?.int_field_1 || 0;
    polItem.diferencia = polItem.qty - maxDelivered;
    
    if (polItem.diferencia > 0 && !polItem.isBar) {
      this.pendingCommands.push(polItem);
    }
  }

  updatePosOrderLine(order_id: any, product_id: any, qty: any) {
    this.posOrderService.updatePosOrderLineDelivered(this.storedObject.id, this.storedObject.string, order_id, product_id, qty).subscribe({
      next: response => {
        console.log('updatePosOrderLineDelivered response:', response.result);
        this.retrieveAllData();
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }

  markAsDispatched(event: any, posOrderLine: any) {
    if (event.detail.checked) {
      console.log(`Plato despachado: ${posOrderLine.product_id[1]}`);
    } else {
      console.log(`Plato desmarcado: ${posOrderLine.product_id[1]}`);
    }
    this.updatePosOrderLine(posOrderLine.order_id[0], posOrderLine.product_id[0], posOrderLine.qty);
  }

}


// import { Component, ViewChild, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { AlertController, IonList, IonRouterOutlet, LoadingController, ModalController, ToastController, Config } from '@ionic/angular';
// import { ConferenceData } from '../../providers/conference-data';
// import { UserData } from '../../providers/user-data';
// import { Opportunity, ProductData } from '../../interfaces/opportunity';
// import { OpportunityService } from '../../services/opportunity.service';
// import { ViewWillEnter, ViewDidEnter, ViewWillLeave } from '@ionic/angular';
// import { PosOrderService } from '../../services/pos-order.service';

// @Component({
//   selector: 'page-schedule',
//   templateUrl: 'schedule.html',
//   styleUrls: ['./schedule.scss'],
// })
// export class SchedulePage implements ViewDidEnter {
//   @ViewChild('scheduleList', { static: true }) scheduleList: IonList;

//   ios: boolean;
//   dayIndex = 0;
//   queryText = '';
//   segment = 'all';
//   excludeTracks: any = [];
//   shownSessions: any = [];
//   groups: any = [];
//   confDate: string;
//   showSearchbar: boolean;
//   opportunities: Opportunity[] = [];
//   login:string = '';
//   name:string = '';
//   s:boolean = false;
//   storedNumber:number =0;
//   cid:string='';
//   cname:string='';
//   solicitudesEnviadas:number=0

//   constructor(
//     public alertCtrl: AlertController,
//     public confData: ConferenceData,
//     public loadingCtrl: LoadingController,
//     public modalCtrl: ModalController,
//     public router: Router,
//     public routerOutlet: IonRouterOutlet,
//     public toastCtrl: ToastController,
//     public user: UserData,
//     public config: Config,
//     private opportunityService: OpportunityService,
//     private posOrderLineService:PosOrderService
//   ) { }

//   ionViewDidEnter() {
//     this.setSesion();
//   }

//   storedObject:any;
//   setSesion(){
//     const storedObject = localStorage.getItem('myObjectKey');
//     if (storedObject) {
//       const myObject = JSON.parse(storedObject);
//       this.storedObject=myObject;
//     }
//     if(this.storedObject.id>0,this.storedObject.string.length>0){
//       this.retrieveAllData();
//     }else{
//       this.router.navigateByUrl('/login');
//     }

//     setTimeout(() => {
//       this.retrieveAllData();
//       setInterval(() => {
//         this.retrieveAllData();
//       }, 25000);
//     }, 15000);
//   }

//   retrieveAllData(){
//     this.getLast24HoursPosOrders();
//   }

//   posOrders: any[] = [];
  
//   getLast24HoursPosOrders(){
//     this.posOrderLineService.getLast24HoursPosOrders(this.storedObject.id,this.storedObject.string).subscribe({
//       next: (response: any) => {
//         this.posOrders=response.result;
//         //console.log('getPosOrderDrafts ',response.result);
//         this.getLast24HoursPosOrderLines();
//       },
//       error: (error: any) => {
//         console.log('Error: ' + error);
//       },
//       complete: () => {
//         //console.log('getPosOrderDrafts complete');
//       }
//     });
//   }

//   posOrderLineList:any[]=[];
//   pendingCommands:any[]=[];
//   pendingSaleOrderLines:any[]=[];

//   getLast24HoursPosOrderLines(){
//     this.pendingSaleOrderLines=[]
//     this.posOrderLineService.getLast24HoursPosOrderLines(this.storedObject.id,this.storedObject.string).subscribe({
//       next: (response: any) => {
//         this.posOrderLineList=response.result;
//         this.getDrinks();
//       },
//       error: (error: any) => {
//         console.log('Error: ' + error);
//       },
//       complete: () => {
//       }
//     });
//   }

//   bebidasList:any[]=[];

//   async getDrinks(){
//     this.opportunityService.getDrinks(this.storedObject.id,this.storedObject.string).subscribe({
//       next: (response: any) => {
//         console.log('getDrinks response: ',response);
//         this.bebidasList=response.result;
//         this.getPosOrderLineDeliveredList();
//       },
//       error: (error: any) => {
//         console.log('Error: ' + error);
//       },
//       complete: () => {
//       }
//     });
//   }
    
//   deliveredList:any[]=[];
//   saleOrderLineRetrievedElement: any
//   posOrderElement: any
//   deliveredListRow: any
//   maxQtyDeliveredItems:any[]=[];
//   saleOrderSingleElement:any

//   getPosOrderLineDeliveredList() {
//     this.posOrderLineService.getPosOrderLineDeliveredList(this.storedObject.id, this.storedObject.string).subscribe({
//       next: (response: any) => {
//         console.log('getPosOrderLineDelivered response:', response.result);
//         this.deliveredList = response.result;
        
//         this.initializeDataStructures();
//         this.processOrders();
  
//         console.log('Pending Commands:', this.pendingCommands);
//       },
//       error: (error: any) => {
//         console.error('Error:', error);
//       }
//     });
//   }

//   private initializeDataStructures() {
//     this.pendingCommands = [];
//     this.maxQtyDeliveredItems = [];
//   }
  
//   bebidas:any[]=[];

//   private processOrders() {
//     this.posOrderLineList.forEach((polItem, index) => {
//       //tada estos e puede reemplazar tranquilamente por un FIND()
//       this.bebidas=[]
//       this.bebidas=this.bebidasList.find(beer => beer.id === polItem.product_id[0]);
//       if(this.bebidas){
//         polItem.isBar=true;
//       }else{
//         polItem.isBar=false;
//       }
//       console.log("polItem"+index,polItem)
//       console.log("bebidas.length"+this.bebidas)
//       this.findMaxQtyDelivered(polItem.order_id[0], polItem.product_id[0]);
//       //podria mejorar esto con FIND() ?
//       this.saleOrderSingleElement = this.posOrders.find(item => item.id === polItem.order_id[0]);
//       polItem.mesa=this.saleOrderSingleElement.table_id[0];
//       this.calculatePendingCommands(polItem);
//     });
//   }
  
//   private findMaxQtyDelivered(orderId: number, productId: number) {
//     this.maxQtyDeliveredItems = []; // Reiniciar la lista
//     this.deliveredList.forEach(deliveredItem => {
//       if (deliveredItem.order_id === orderId && deliveredItem.product_id === productId) {
//         if (this.maxQtyDeliveredItems.length === 0 || deliveredItem.qty > this.maxQtyDeliveredItems[0].qty) {
//           this.maxQtyDeliveredItems=[];
//           this.maxQtyDeliveredItems.push(deliveredItem);
//         }
//       }
//     });
//   }
  
//   private calculatePendingCommands(polItem: any) {
//     if (this.maxQtyDeliveredItems.length > 0) {
//       console.log("polItem qty:", polItem.qty, "maxQtyDeliveredItems int_field_1:", this.maxQtyDeliveredItems);

//       polItem.diferencia = polItem.qty - this.maxQtyDeliveredItems[0].int_field_1;
//       if (polItem.diferencia > 0 && !polItem.isBar) {
//         this.pendingCommands.push(polItem);
//       }
//     } else {
//       polItem.diferencia=0;
//       if (polItem.diferencia > 0 && !polItem.isBar) {
//         this.pendingCommands.push(polItem);
//       }
//     }
//   }
  
//   updatePosOrderLine(order_id:any,product_id:any,qty:any){
//     this.posOrderLineService.updatePosOrderLineDelivered(this.storedObject.id,this.storedObject.string,order_id,product_id,qty).subscribe({
//       next: (response: any) => {
//         console.log('updatePosOrderLineDelivered response : ',response.result);
//         this.retrieveAllData();
//       },
//       error: (error: any) => {
//         console.log('Error: ' + error);
//       },
//       complete: () => {}
//     });
//   }

//   clearLocalStorage(): void {
//     localStorage.clear();
//     console.log('LocalStorage has been cleared.');
//   }

//   markAsDispatched(event: any, posOrderLine: any) {
//     const isChecked = event.detail.checked;
//     if (isChecked) {
//       console.log(`Plato despachado: ${posOrderLine.product_id[1]}`);
//     } else {
//       console.log(`Plato desmarcado: ${posOrderLine.product_id[1]}`);
//     }
//     this.updatePosOrderLine(posOrderLine.order_id[0],posOrderLine.product_id[0],posOrderLine.qty);
//   }
//   updateSchedule() {}

// }
