import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, IonList, LoadingController, ModalController, ToastController, Config } from '@ionic/angular';
import { ConferenceData } from '../../providers/conference-data';
import { UserData } from '../../providers/user-data';
import { OpportunityService } from '../../services/opportunity.service';
import { PosOrderService } from '../../services/pos-order.service';
import { TableService } from '../../services/table.service';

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
  mesas: any[] = [];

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
    private posOrderService: PosOrderService,
    private tableService: TableService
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
    this.getMesas();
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
      polItem.mesaName = (this.mesas.find(m => m.id === order?.table_id[0] ) || {}).name || null;
      //console.log("stop")
      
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

  getMesas() {
    this.tableService.getTables(this.storedObject.id, this.storedObject.string).subscribe({
      next: response => {
        this.mesas = response.result;
        //this.getLast24HoursPosOrderLines();
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }

}




