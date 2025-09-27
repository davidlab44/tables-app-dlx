import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, IonList, LoadingController, ModalController, ToastController, Config } from '@ionic/angular';
import { ConferenceData } from '../../providers/conference-data';
import { UserData } from '../../providers/user-data';
import { OpportunityService } from '../../services/opportunity.service';
import { PosOrderService } from '../../services/pos-order.service';
import { TableService } from '../../services/table.service';
import { environment } from '../../../environments/environment';
import { ActivatedRoute } from '@angular/router'
import { Session } from '../../interfaces/session';
import { SessionService } from '../../services/session.service';
import { UtilService } from '../../services/util.service';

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
  productList: any[] = [];
  filteredProductList: any[] = [];
  maxQtyDeliveredItems: any[] = [];
  queryText:any
  mesas: any[] = [];
  activeSession: Session | null = null;
  sessionId: number | null = null;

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
    private tableService: TableService,
    private route: ActivatedRoute,
    private sessionService:SessionService,
    private utilService:UtilService
  ) {}

  hash:string='';
  table:any
  ngOnInit() {
    this.getActiveSession();
    this.route.queryParams.subscribe(params => {
      const id = params['id'];
      //this.table = params['table'];
      console.log('ID categoría recibida:', id);
      //console.log('table recibida:', this.table);
      if(Number(id)>0){
        this.getProductByCat(Number(id));
      }else{
        this.getProductByCat(2);
      }
    });
    console.log("ngOnInit")
  }

  updateSchedule(){
    this.filteredProductList = this.searchProducts(this.queryText, this.productList);
    //console.log("sin filtrar",this.productList);
    //console.log("filtered",this.filteredProductList);
    if(this.filteredProductList && this.filteredProductList.length && this.filteredProductList.length==0){
      this.filteredProductList=this.productList
    }
  }

  ionViewDidEnter() {}

  posCategId:number=0
  getProductByCat(categId:number) {
    this.posCategId=categId;
    //console.log("cat en metod init",this.posCategId)
    this.opportunityService.getProductsByCat(environment.i, environment.p,categId).subscribe({
      next: response => {
        console.log('products By Cat',response.result)
        this.productList = response.result;
        this.filteredProductList = response.result;
        //this.getPosOrderLineDeliveredList();
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }

  session: any;
  getActiveSession() {
    this.sessionService.getActiveSession(environment.i, environment.p).subscribe({
      next: (session: Session | null) => {
        //console.log('getActiveSession', session);
        if (session) {
          this.activeSession = session;
          this.sessionId = session.id;
          //console.log('ID de la sesión:', this.sessionId);
          // Guardamos en localStorage
          localStorage.setItem('current_pos_session', JSON.stringify(session));
        } else {
          console.log('No hay sesión activa');
          //Borramos la clave si no hay sesión
          localStorage.removeItem('current_pos_session');
        }
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }


  searchProducts(hash: string, productList: any[]): any[] {
    if (!hash || hash.trim() === '') return productList;
    return productList.filter(product =>
      product.name.toLowerCase().includes(hash.toLowerCase())
    );
  }


    
  //   addToOrder(product: any) {
  //   const availableQuantity = product.qty_available;
  //   // Traer la lista actual del carrito
  //   let order: any[] = JSON.parse(localStorage.getItem('order') || '[]');
  //   // Buscar si el producto ya existe en la orden
  //   const existing = order.find(item => item.id === product.id);
  //   if (existing) {
  //     if (existing.cant + 1 <= availableQuantity) {
  //       existing.cant += 1;
  //     } else {
  //       alert(`No puedes agregar más de ${availableQuantity} unidades de ${product.display_name || product.name}`);
  //       return;
  //     }
  //   } else {
  //     if (availableQuantity >= 1) {
  //       order.push({
  //         id: product.id,
  //         name: product.display_name || product.name,
  //         price: product.list_price,
  //         cant: 1
  //       });
  //       this.utilService.presentToast('agregado','success',800);
  //     } else {
  //       this.utilService.presentToast(`Stock insuficiente para ${product.display_name || product.name}`,'danger',800);
  //       return;
  //     }
  //   }
  //   localStorage.setItem('order', JSON.stringify(order));
  // }



  addToOrder(product: any) {
    const availableQuantity = product.qty_available;

    // 🔑 1. Recuperar o crear el UID de la orden
    let currentUid = localStorage.getItem('current_order_uid');
    if (!currentUid) {
      currentUid = Date.now().toString();
      localStorage.setItem('current_order_uid', currentUid);
      console.log("Nuevo UID creado:", currentUid);
    }

    // 🔑 2. Recuperar carrito actual
    let order: any[] = JSON.parse(localStorage.getItem('order') || '[]');

    // 🔑 3. Buscar si el producto ya existe en la orden
    const existing = order.find(item => item.id === product.id);

    if (existing) {
      if (existing.cant + 1 <= availableQuantity) {
        existing.cant += 1;
      } else {
        this.utilService.presentToast(
          `No puedes agregar más de ${availableQuantity} unidades de ${product.display_name || product.name}`,
          'danger',
          800
        );
        return;
      }
    } else {
      if (availableQuantity >= 1) {
        order.push({
          id: product.id,
          name: product.display_name || product.name,
          price: product.list_price,
          cant: 1,
          //posCategId: product.categ_id ? product.categ_id[0] : null, // 👈 se almacena el id de la categoría POS
          posCategId: this.posCategId,
        });
        this.utilService.presentToast('Producto agregado ✅', 'success', 800);
      } else {
        this.utilService.presentToast(
          `Stock insuficiente para ${product.display_name || product.name}`,
          'danger',
          800
        );
        return;
      }
    }

    // 🔑 4. Guardar carrito actualizado en localStorage
    localStorage.setItem('order', JSON.stringify(order));
  }





//   addToOrder(product: any) {
//   const availableQuantity = product.qty_available;

//   // 🔑 1. Recuperar o crear el UID de la orden
//   let currentUid = localStorage.getItem('current_order_uid');
//   if (!currentUid) {
//     currentUid = Date.now().toString();
//     localStorage.setItem('current_order_uid', currentUid);
//     console.log("Nuevo UID creado:", currentUid);
//   }

//   // 🔑 2. Recuperar carrito actual
//   let order: any[] = JSON.parse(localStorage.getItem('order') || '[]');

//   // 🔑 3. Buscar si el producto ya existe en la orden
//   const existing = order.find(item => item.id === product.id);

//   if (existing) {
//     if (existing.cant + 1 <= availableQuantity) {
//       existing.cant += 1;
//     } else {
//       this.utilService.presentToast(
//         `No puedes agregar más de ${availableQuantity} unidades de ${product.display_name || product.name}`,
//         'danger',
//         800
//       );
//       return;
//     }
//   } else {
//     if (availableQuantity >= 1) {
//       order.push({
//         id: product.id,
//         name: product.display_name || product.name,
//         price: product.list_price,
//         cant: 1,
//       });
//       this.utilService.presentToast('Producto agregado ✅', 'success', 800);
//     } else {
//       this.utilService.presentToast(
//         `Stock insuficiente para ${product.display_name || product.name}`,
//         'danger',
//         800
//       );
//       return;
//     }
//   }
//   localStorage.setItem('order', JSON.stringify(order));
// }

  getLast24HoursPosOrders() {
    this.posOrderService.getLast24HoursPosOrders(environment.i, environment.p).subscribe({
      next: response => {
        this.posOrders = response.result;
        this.getLast24HoursPosOrderLines();
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }

  getLast24HoursPosOrderLines() {
    this.posOrderService.getLast24HoursPosOrderLines(environment.i, environment.p).subscribe({
      next: response => {
        this.posOrderLineList = response.result;
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }


  getPosOrderLineDeliveredList() {
    this.posOrderService.getPosOrderLineDeliveredList(environment.i, environment.p).subscribe({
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
      polItem.isBar = !!this.productList.find(beer => beer.id === polItem.product_id[0]);
      
      const order = this.posOrders.find(item => item.id === polItem.order_id[0]);
      polItem.mesa = order?.table_id[0] || null;
      polItem.mesaName = (this.mesas.find(m => m.id === order?.table_id[0] ) || {}).name || null;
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
    
    if (polItem.diferencia > 0 && !polItem.isBar && polItem.mesa>0 && polItem.mesaName.length>0) {
      this.pendingCommands.push(polItem);
    }
  }

  updatePosOrderLine(order_id: any, product_id: any, qty: any) {
    this.posOrderService.updatePosOrderLineDelivered(environment.i, environment.p, order_id, product_id, qty).subscribe({
      next: response => {
        console.log('updatePosOrderLineDelivered response:', response.result);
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
    this.tableService.getTables(environment.i, environment.p).subscribe({
      next: response => {
        this.mesas = response.result;
      },
      error: error => console.error('Error:', error),
      complete: () => {}
    });
  }

}




