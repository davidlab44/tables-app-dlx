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
import { forEach } from 'cypress/types/lodash';

@Component({
  selector: 'page-schedule',
  templateUrl: 'schedule.html',
  styleUrls: ['./schedule.scss'],
})
export class SchedulePage implements OnInit,ViewWillEnter,ViewDidEnter,ViewWillLeave {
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
  name:string = '';
  s:boolean = false;
  storedNumber:number =0;
  cid:string='';
  cname:string='';
  solicitudesEnviadas:number=0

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
  }

  storedObject:any;
  setSesion(){
    const storedObject = localStorage.getItem('myObjectKey');
    if (storedObject) {
      const myObject = JSON.parse(storedObject);
      this.storedObject=myObject;
      //console.log('stored Object',this.storedObject)
    }
    if(this.storedObject.id>0,this.storedObject.string.length>0){
      this.retrieveAllData();
    }else{
      this.router.navigateByUrl('/login');
    }


    // Ejecutar retrieveAllData() después de 15 segundos
    setTimeout(() => {
      this.retrieveAllData();

      // Luego ejecutarlo cada 25 segundos indefinidamente
      setInterval(() => {
        this.retrieveAllData();
      }, 25000);
    }, 15000);


  }

  retrieveAllData(){
    this.getLast24HoursPosOrders();
  }

  posOrders: any[] = [];
  
  getLast24HoursPosOrders(){
    this.posOrderLineService.getLast24HoursPosOrders(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        this.posOrders=response.result;
        //console.log('getPosOrderDrafts ',response.result);
        this.getLast24HoursPosOrderLines();
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      },
      complete: () => {
        //console.log('getPosOrderDrafts complete');
      }
    });
  }

  posOrderLineList:any[]=[];
  pendingCommands:any[]=[];
  pendingSaleOrderLines:any[]=[];

  getLast24HoursPosOrderLines(){
    this.pendingSaleOrderLines=[]
    this.posOrderLineService.getLast24HoursPosOrderLines(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        this.posOrderLineList=response.result;
        //console.log('getTodayPosOrderLines response : ',response.result);
        this.getPosOrderLineDeliveredList();
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      },
      complete: () => {
      }
    });
  }

  deliveredList:any[]=[];
  saleOrderLineRetrievedElement: any
  posOrderElement: any
  deliveredListRow: any
  maxQtyDeliveredItems:any[]=[];
  saleOrderSingleElement:any

  getPosOrderLineDeliveredList() {
    this.posOrderLineService.getPosOrderLineDeliveredList(this.storedObject.id, this.storedObject.string).subscribe({
      next: (response: any) => {
        console.log('getPosOrderLineDelivered response:', response.result);
        this.deliveredList = response.result;
        
        this.initializeDataStructures();
        this.processOrders();
  
        console.log('Pending Commands:', this.pendingCommands);
      },
      error: (error: any) => {
        console.error('Error:', error);
      }
    });
  }
  

  private initializeDataStructures() {
    this.pendingCommands = [];
    this.maxQtyDeliveredItems = [];
  }
  
  private processOrders() {
    //this.posOrders.forEach(posOrderItem => {
      this.posOrderLineList.forEach(polItem => {
        //tada estos e puede reemplazar tranquilamente por un FIND()
        this.findMaxQtyDelivered(polItem.order_id[0], polItem.product_id[0]);
        //AGREGAR LA MESA CON FIND()
        this.saleOrderSingleElement = this.posOrders.find(item => item.id === polItem.order_id[0]);
        polItem.mesa=this.saleOrderSingleElement.table_id[0];
        this.calculatePendingCommands(polItem);
      });
    //});
  }
  
  private findMaxQtyDelivered(orderId: number, productId: number) {
    this.maxQtyDeliveredItems = []; // Reiniciar la lista
  
    this.deliveredList.forEach(deliveredItem => {
      if (deliveredItem.order_id === orderId && deliveredItem.product_id === productId) {
        if (this.maxQtyDeliveredItems.length === 0 || deliveredItem.qty > this.maxQtyDeliveredItems[0].qty) {
          this.maxQtyDeliveredItems=[];
          this.maxQtyDeliveredItems.push(deliveredItem);
        }
      }
    });
    //console.log("maxQtyDeliveredItems list", this.maxQtyDeliveredItems);
  }
  
  private calculatePendingCommands(polItem: any) {
    if (this.maxQtyDeliveredItems.length > 0) {
      console.log("polItem qty:", polItem.qty, "maxQtyDeliveredItems int_field_1:", this.maxQtyDeliveredItems);
  
      polItem.diferencia = polItem.qty - this.maxQtyDeliveredItems[0].int_field_1;
  
      if (polItem.diferencia > 0) {
        this.pendingCommands.push(polItem);
      }
    } else {
      polItem.diferencia=0;
      this.pendingCommands.push(polItem);
    }
  }
  



  //# update
  updatePosOrderLine(order_id:any,product_id:any,qty:any){
    this.posOrderLineService.updatePosOrderLineDelivered(this.storedObject.id,this.storedObject.string,order_id,product_id,qty).subscribe({
      next: (response: any) => {
        //console.log('updatePosOrderLineDelivered response : ',response.result);
        console.log('updatePosOrderLineDelivered response : ',response.result);
        this.retrieveAllData();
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


  clearLocalStorage(): void {
    localStorage.clear();
    console.log('LocalStorage has been cleared.');
  }

  markAsDispatched(event: any, posOrderLine: any) {
    const isChecked = event.detail.checked;
    if (isChecked) {
      console.log(`Plato despachado: ${posOrderLine.product_id[1]}`);
    } else {
      console.log(`Plato desmarcado: ${posOrderLine.product_id[1]}`);
    }
    this.updatePosOrderLine(posOrderLine.order_id[0],posOrderLine.product_id[0],posOrderLine.qty);
    // Aquí puedes agregar lógica adicional, por ejemplo, actualizar el estado en el backend
  }
  updateSchedule() {}
}
















  //MESA
  // this.deliveredList.forEach((item2, index2) => {
  //   this.saleOrderLineRetrievedElement = this.saleOrderLineList.find(item => item.id === item2.order_line_id[0]);
  //       if (item2.qty_delivered < this.saleOrderLineRetrievedElement.qty) {
  //           this.posOrderElement = this.posOrders.find(item => item.id === this.saleOrderLineRetrievedElement.order_id[0]);
  //           this.saleOrderLineRetrievedElement.mesa=this.posOrderElement.table_id[0];
  //           this.saleOrderLineRetrievedElement.diferencia= this.saleOrderLineRetrievedElement.qty - item2.qty_delivered;
  //           this.pendingCommands.push(this.saleOrderLineRetrievedElement)
  //       }
  // });
  // modifiedServerSaleOrderLineList:any[]=[];
  // pol:any

  // getDrinks(){
  //   //let elementId1:any
  //   this.pol={};
  //   this.modifiedServerSaleOrderLineList=[]
  //   this.opportunityService.getDrinks(this.storedObject.id,this.storedObject.string).subscribe({
  //     next: (response: any) => {
  //       console.log('getDrinks response : ',response);
  //       this.serverSaleOrderLineList.forEach((pol, indx) => {
  //         if(pol.bool_field_1==true){
  //           this.removeLine(pol.order_id[0],pol.id)
  //         }
  //       });
        
  //       this.serverSaleOrderLineList.forEach((posOrderLine, ind) => {
  //         posOrderLine.isbar=false;
  //         response.result.forEach((bebida, indice) => {
  //           //console.log(`Índice: ${indice}, bomLine: ${bomLine}`);
  //           if(posOrderLine.product_id[0]==bebida.id){
  //             posOrderLine.isBar = true;
  //           }
  //           this.pol=posOrderLine
  //           //console.log(this.pol)
  //         });
  //         this.modifiedServerSaleOrderLineList.push(this.pol);
  //       });
        
  //       console.log('modifiedServerSaleOrderLineList: ',this.modifiedServerSaleOrderLineList);
  //       //setear la cantidad de comandas (que se mostraran) 
  //       //refactor a la cantidad de comandas reales que se vana  mostrar las que tengan pol bool_fiels_1 false
  //       this.posOrders.forEach((item, indice) => {
  //         if(item.lines.length>0){
  //           this.ff++
  //         }
  //       });
  //     },
  //     error: (error: any) => {
  //       //alert('Error: ' + error);
  //       console.log('Error: ' + error);
  //     },
  //     complete: () => {
  //     }
  //   });
  // }
  
  // removeLine(draftId: number, line: any){
  //   this.posOrders.forEach((draft, index) => {
  //     if(draft.id==draftId){
  //       draft.lines= draft.lines.filter(draftLine => draftLine.id !== line.id);
  //     }
  //   });
  // }



  // getPosOrderLineDeliveredList(){
  //   this.posOrderLineService.getPosOrderLineDeliveredList(this.storedObject.id,this.storedObject.string).subscribe({
  //     next: (response: any) => {
  //       console.log('getPosOrderLineDelivered response : ',response.result);
  //       this.deliveredList=response.result;
  //       this.pendingCommands=[];
  //       this.maxQtyDeliveredItems=[];
  //       this.posOrders.forEach((posOrderItem, posOrderIndex) => {
  //         this.posOrderLineList.forEach((polItem, polIndex) => {
  //           this.deliveredList.forEach((deliveredItem, deliveredIndex) => {
  //             //si existe en deliveredList
  //             if(deliveredItem.order_id ==posOrderItem.id && deliveredItem.product_id == polItem.product_id[0]){
  //               if(this.maxQtyDeliveredItems.length>0){
  //                 if(deliveredItem.qty > this.maxQtyDeliveredItems[0].qty){
  //                   //this.maxQtyDeliveredItems=[];
  //                   this.maxQtyDeliveredItems.push(deliveredItem);
  //                 }
  //               }else{
  //                 this.maxQtyDeliveredItems.push(deliveredItem);
  //               }
  //             }
  //           });
  //           console.log("maxQtyDeliveredItems list ",this.maxQtyDeliveredItems);
  //           //si hay registros en pos_order_line_delivered model hace la peracion, else lo agreega directo
  //           if(this.maxQtyDeliveredItems.length>0){
  //             console.log("politem qty: "+polItem.qty+" DeliveredItemqty: "+this.maxQtyDeliveredItems[0].qty)
  //             polItem.diferencia=polItem.qty-this.maxQtyDeliveredItems[0].qty;
  //             if(polItem.diferencia>0)
  //             this.pendingCommands.push(polItem)
  //           }else{
  //             this.pendingCommands.push(polItem)
  //           }
  //         });
  //       });
       
  //       console.log('pending commands',this.pendingCommands);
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




  // updateSchedule() {
  //   if (this.scheduleList) {
  //     this.scheduleList.closeSlidingItems();
  //   }

  //   this.confData.getTimeline(this.dayIndex, this.queryText, this.excludeTracks, this.segment).subscribe((data: any) => {
  //     this.shownSessions = data.shownSessions;
  //     this.groups = data.groups;
  //   });
  // }