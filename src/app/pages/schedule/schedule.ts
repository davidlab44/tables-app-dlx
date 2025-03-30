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
  // patientData: boolean =false;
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
  // highlightedOpportunity:Opportunity = {
  //   id: 0,
  //   name: '',
  //   description: '',
  //   create_uid:[0,''],
  //   categ_id:[0,''],
  //   default_code: false,
  //   list_price: 0,
  //   qty_available: 0,
  //   image_1920:false
  // }
  solicitudesEnviadas:number=0
  // capturedImage: string | undefined;
  // imagenCapturada:string = ''; 
  ff=0;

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
      console.log('stored Object',this.storedObject)
    }
    if(this.storedObject.id>0,this.storedObject.string.length>0){
      this.retrieveAllData();
    }else{
      this.router.navigateByUrl('/login');
    }
  }

  retrieveAllData(){
    this.getLast24HoursPosOrders();
  }

  posOrders: any[] = [];
  
  getLast24HoursPosOrders(){
    this.posOrderLineService.getLast24HoursPosOrders(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        this.posOrders=response.result;
        console.log('getPosOrderDrafts ',response);
        this.getLast24HoursPosOrderLines();
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      },
      complete: () => {
        console.log('getPosOrderDrafts complete');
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
        console.log('getTodayPosOrderLines response : ',response);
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

  getPosOrderLineDeliveredList(){
    this.posOrderLineService.getPosOrderLineDeliveredList(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        console.log('getPosOrderLineDelivered response : ',response);
        this.deliveredList=response.result;
        this.pendingCommands=[];
        // this.posOrders.forEach((posOrderItem, posOrderIndex) => {
        //   this.posOrderLineList.forEach((polItem, polIndex) => {
        //     //si este product id existe en esta order en delivered 
        //     //si true hacer la operacion 
        //     // agregarlo directamente
        //     this.deliveredListRow = this.saleOrderLineList.find(deliveredItem =>deliveredItem.order_line === item2.order_line_id[0] && deliveredItem.product_id === item2.product_id
        //   );
          
        //     if(){

        //     }
        //   });
        // });


        
        // this.deliveredList.forEach((item2, index2) => {
        //   this.saleOrderLineRetrievedElement = this.saleOrderLineList.find(item => item.id === item2.order_line_id[0]);
        //       if (item2.qty_delivered < this.saleOrderLineRetrievedElement.qty) {
        //           this.posOrderElement = this.posOrders.find(item => item.id === this.saleOrderLineRetrievedElement.order_id[0]);
        //           this.saleOrderLineRetrievedElement.mesa=this.posOrderElement.table_id[0];
        //           this.saleOrderLineRetrievedElement.diferencia= this.saleOrderLineRetrievedElement.qty - item2.qty_delivered;
        //           this.pendingCommands.push(this.saleOrderLineRetrievedElement)
        //       }
        // });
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
  

  // Method to remove a line and return the modified array
  removeLine(draftId: number, line: any){
    this.posOrders.forEach((draft, index) => {
      if(draft.id==draftId){
        draft.lines= draft.lines.filter(draftLine => draftLine.id !== line.id);
      }
    });
  }

  updatePosOrderLine(id:any,qty:any){
    this.posOrderLineService.updatePosOrderLineDelivered(this.storedObject.id,this.storedObject.string,id,qty).subscribe({
      next: (response: any) => {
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

  updateSchedule() {
    if (this.scheduleList) {
      this.scheduleList.closeSlidingItems();
    }

    this.confData.getTimeline(this.dayIndex, this.queryText, this.excludeTracks, this.segment).subscribe((data: any) => {
      this.shownSessions = data.shownSessions;
      this.groups = data.groups;
    });
  }

  clearLocalStorage(): void {
    localStorage.clear();
    console.log('LocalStorage has been cleared.');
  }
  

  

  markAsDispatched(event: any, serverSaleOrderLine: any) {
    const isChecked = event.detail.checked;
    if (isChecked) {
      console.log(`Plato despachado: ${serverSaleOrderLine.product_id[1]}`);
    } else {
      console.log(`Plato desmarcado: ${serverSaleOrderLine.product_id[1]}`);
    }

    this.updatePosOrderLine(serverSaleOrderLine.id,serverSaleOrderLine.qty);
    // Aquí puedes agregar lógica adicional, por ejemplo, actualizar el estado en el backend
  }
  

}

    // const ids = this.deliveredList.map(order => order.order_line_id);
    // console.log("array de ids",ids)
    // console.log("array de ids",ids)
    //si id in deliveredList