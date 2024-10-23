import { Component, ViewChild, OnInit,NgModule } from '@angular/core';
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
import { Vehicle } from '../../interfaces/vehicle';
import { FormsModule } from '@angular/forms';
import { Mix } from '../../interfaces/mix';
import { SignupPage } from '../signup/signup';
import { SaleOrderService } from '../../services/sale-order.service';
import { MrpBomService } from '../../service/mrp-bom.service';
import { GranService } from '../../services/gran.service';
import { SaleOrderDraft,SaleOrderLine } from '../../interfaces/sale-order';
import { MrpBomLine } from '../../interfaces/mrp-bom';
import { forEach } from 'cypress/types/lodash';
import { ObjectToPrint } from '../../interfaces/object-to-print';

@Component({
  selector: 'page-tags',
  templateUrl: 'tags.html',
  styleUrls: ['./tags.scss'],
})
export class TagsPage implements OnInit,ViewWillEnter,ViewDidEnter,ViewWillLeave {
  
  idDraft:any;
  login:string = '';
  email:string = '';
  name:string = '';
  im_hr:boolean = false;
  have_a_workspace:boolean = false;
  speakers: any[] = [];
  ios:boolean=false;
  showSearchbar: boolean=false;
  queryText = '';
  isPatientFilled: boolean =false;
  draftLocal:SaleOrderDraft={
    id:0,
    int_field_1:0,
    patient_name: '',
    patient_type_document: 1,
    patient_dni: '',
    patient_area: ''
  }
  orderLines:any=[];
  detallesBom:any=[];
  dayIndex = 0;
  segment = 'all';
  excludeTracks: any = [];
  shownSessions: any = [];
  groups: any = [];
  confDate: string;
  mixes: Opportunity[] = [];
  vehiculos: Vehicle[] = [];
  presentaciones: Vehicle[] = [];
  vias: Vehicle[] = [];
  tinfusion: Vehicle[] = [];
  bom:Mix = {
    id: 0,
    product_tmpl_id: [0, ''],
    name: '',
    description: '',
    create_uid: [0, ''],
    categ_id: [0, ''],
    default_code: false,
    list_price: 0,
    qty_available: 0,
    image_1920: false,
    presentacion: 0,
    via_de_administracion: 0,
    vehicle: 0,
    volumen_final: 0,
    concentracion_mg: 0,
    duracionFrio: undefined,
    duracionCaliente: undefined,
    observaciones: ''
  }
  mixVisibility:boolean=false;
  filteredMixes: Opportunity[] = [];
  elementosDelPedido: any[]= [];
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
  variantssss:number =0;
  elementosModificados:Mix[]=[];
  granId:number=0;
  old:boolean=false;
  // results = [
  //   { "id": 38, "name": "SSN 0.9% x 25 mL" },
  //   { "id": 39, "name": "SSN 0.9% x 50 mL" },
  //   { "id": 40, "name": "SSN 0.9% x 100 mL" },
  //   { "id": 41, "name": "SSN 0.9% x 250 mL" },
  //   { "id": 42, "name": "SSN 0.9% x 500 mL" },
  //   { "id": 43, "name": "D.A.D 5% x 250 mL" },
  //   { "id": 44, "name": "D.A.D 5% x 500 mL" },
  //   { "id": 45, "name": "SSN 0.9% Jeringa Prellenada" },
  //   { "id": 46, "name": "Lactato de Ringer x 500mL" }
  // ];
  typosDeIdentificaciones = [
    { "id": 1, "name": "Cedula de ciudadania" },
    { "id": 2, "name": "Tarjeta de identidad" },
    { "id": 3, "name": "Cedula de extranjeria" },
    { "id": 4, "name": "Pasaporte" },
    { "id": 5, "name": "Otro" },
  ];
  // volumenesFinales = [
  //   { "id": 1, "name": "mL" },
  //   { "id": 2, "name": "UI" }
  // ];
  baseNameCants = [
    { "id": 1, "name": "1" },
    { "id": 2, "name": "2" },
    { "id": 3, "name": "3" },
    { "id": 4, "name": "4" },
    { "id": 5, "name": "5" }
  ];
  numero: string;
  numeroMl: string;
  numeroVf: string;
  numeroTc: string;
  numeroTf: string;
  isValid: boolean = true;
  isMlValid: boolean = true;
  isVfValid: boolean = true;
  concentracionMg = {
    product_id: 0,
    product_qty: 0,
    product_uom_id: 0,
  }
  concentracionMl = {
    product_id: 0,
    product_qty: 0,
    product_uom_id: 0,
  }
  concentracionVf = {
    product_id: 0,
    product_qty: 0,
    product_uom_id: 0,
  }
  temperaturaCaliente:string='';
  // temperaturaCaliente = {
  //   product_id: 0,
  //   product_qty: 0,
  //   product_uom_id: 0,
  // }
  temperaturaFria:string='';
  // temperaturaFria = {
  //   product_id: 0,
  //   product_qty: 0,
  //   product_uom_id: 0,
  // }
  mrpBomLinesMadre:any=[];

  mrpBomLinePresentacion:any=[];
  mrpBomLineVehicle:any=[];
  mrpBomLineInfusion:any=[];
  mrpBomLineVia:any=[];
  mrpBomLineConcentracionMg:any=[];
  mrpBomLineConcentracionMl:any=[];
  mrpBomLineConcentracionUi:any=[];

  opcionSeleccionada: any = null;
  orderLine: any={
    "product_id": 0,
    "product_uom_qty": 1,
    "price_unit": 0
  }
  selectedProductToHighlight=0;
  selectedDraft:any={
    id:0,
    name:''
  }
  editing=false;
  drafts: any[] = [];

  objectToPrint: ObjectToPrint = {
    granId: 0,
    sol: {
      id: 0,
      order_id: [0, ''],
      product_id: [0, ''],
      productUomQty: 0,
      priceUnit: 0,
      discount: 0
    },
    mrpBom: {
      id: 0,
      analytic_distribution: false,
      analytic_distribution_search: false,
      analytic_precision: 0,
      message_is_follower: false,
      message_follower_ids: [],
      message_partner_ids: [],
      message_ids: [],
      has_message: false,
      message_needaction: false,
      message_needaction_counter: 0,
      message_has_error: false,
      message_has_error_counter: 0,
      message_attachment_count: 0,
      website_message_ids: [],
      message_has_sms_error: false,
      code: false,
      active: false,
      type: '',
      product_tmpl_id: [0, ''],
      product_id: [0,''],
      bom_line_ids: [],
      byproduct_ids: [],
      product_qty: 0,
      product_uom_id: [0, ''],
      product_uom_category_id: [0, ''],
      sequence: 0,
      operation_ids: [],
      ready_to_produce: '',
      picking_type_id: false,
      company_id: [0, ''],
      consumption: '',
      possible_product_template_attribute_value_ids: [],
      allow_operation_dependencies: false,
      produce_delay: 0,
      days_to_prepare_mo: 0,
      display_name: '',
      create_uid: [0, ''],
      create_date: '',
      write_uid: [0, ''],
      write_date: '',
      analytic_distribution_text: false,
      analytic_account_ids: [],
      str_field_1: '',
      str_field_2: '',
      str_field_3: '',
      str_field_4: '',
      str_field_5: '',
      bool_field_1: false,
      bool_field_2: false,
      bool_field_3: false,
      bool_field_4: false,
      bool_field_5: false,
      sale_image_1920: false,
      int_field_1: 0,
      int_field_2: 0,
      int_field_3: 0,
      int_field_4: 0,
      int_field_5: 0
    },
    draft: {
      id: 0,
      int_field_1: 0,
      patient_name: '',
      patient_type_document: 0,
      patient_dni: '',
      patient_area: ''
    },
    cantidad: {},
    mrpBomLinesMadre: {},
    qfLibera: '',
    qfElabora: '',
    mrpBomLinePresentacion: {
      product_id: 0,
      product_qty: 0,
      product_uom_id: 0,
      str_field_5: ''
    },
    mrpBomLineVia: {
      product_id: 0,
      product_qty: 0,
      product_uom_id: 0,
      str_field_5: ''
    },
    mrpBomLineTinfusion: {
      product_id: 0,
      product_qty: 0,
      product_uom_id: 0,
      str_field_5: ''
    },
    mrpBomLineVehiculo: {
      product_id: 0,
      product_qty: 0,
      product_uom_id: 0,
      str_field_5: ''
    },
    mrpBomLineConcentracionMg: {
      product_id: 0,
      product_qty: 0,
      product_uom_id: 0,
      str_field_5: ''
    },
    mrpBomLineConcentracionMl: {
      product_id: 0,
      product_qty: 0,
      product_uom_id: 0,
      str_field_5: ''
    },
    mrpBomLineConcentracionUi: {
      product_id: 0,
      product_qty: 0,
      product_uom_id: 0,
      str_field_5: ''
    },
    temperaturaCaliente:'',
    temperaturaFria: '',
    observaciones:''
  };

  constructor(public confData: ConferenceData,
    private opportunityService: OpportunityService,
    private saleOrderService:SaleOrderService,
    public router: Router,
    public routerOutlet: IonRouterOutlet,
    public toastCtrl: ToastController,
    private mrpBomService:MrpBomService,
    private granService:GranService) {}

  //selectedValue: number | undefined;

  ngOnInit() {
    this.setSesion();
    this.getRemoteProducts();
    this.getGranWhereStateTags();
    //this.selectedProductCantidad = 3;
  }

  ionViewDidEnter() {
    this.setSesion();
    //this.getDrafts();
  }




  //===============================
  // asignaciones
  //===============================
  // mrpBomlineInputPresentacion:MrpBomLine = {
  //   product_id: 0,
  //   product_qty: 0,
  //   product_uom_id: 0,
  //   str_field_5: '',
  // }
  setMrpBomLinePresentacion(event: any,product_util_id:number): void {
    this.objectToPrint.mrpBomLinePresentacion.product_id=product_util_id
    this.objectToPrint.mrpBomLinePresentacion.product_qty=1;
    this.objectToPrint.mrpBomLinePresentacion.product_uom_id=event.detail.value.id;
    this.objectToPrint.mrpBomLinePresentacion.str_field_5=event.detail.value.name;
    // this.opcionSeleccionada = event.detail.value; // Obtener el objeto completo
    // this.mrpBomlineInputPresentacion.product_id=product_util_id;
    // this.mrpBomlineInputPresentacion.product_qty=1;
    // this.mrpBomlineInputPresentacion.product_uom_id=event.detail.value.id;
    // this.mrpBomlineInputPresentacion.str_field_5=event.detail.value.name;
    // this.mrpBomLinePresentacion.push(0,0,this.mrpBomlineInputPresentacion);
  }

  // mrpBomlineInputVehiculo:MrpBomLine = {
  //   product_id: 0,
  //   product_qty: 0,
  //   product_uom_id: 0,
  //   str_field_5: '',
  // }
  setMrpBomLineVehiculo(event: any,product_util_id:number): void {
    this.objectToPrint.mrpBomLineVehiculo.product_id=product_util_id;
    this.objectToPrint.mrpBomLineVehiculo.product_qty=1;
    this.objectToPrint.mrpBomLineVehiculo.product_uom_id=event.detail.value.id;
    this.objectToPrint.mrpBomLineVehiculo.str_field_5=event.detail.value.name;
    // this.mrpBomlineInputVehiculo.product_id=product_util_id;
    // this.mrpBomlineInputVehiculo.product_qty=1;
    // this.mrpBomlineInputVehiculo.product_uom_id=event.detail.value.id;
    // this.mrpBomlineInputVehiculo.str_field_5=event.detail.value.name;
    // this.mrpBomLineVehicle.push(0,0,this.mrpBomlineInputVehiculo);
  }

  // mrpBomlineInputVia:MrpBomLine = {
  //   product_id: 0,
  //   product_qty: 0,
  //   product_uom_id: 0,
  //   str_field_5: '',
  // }
  setMrpBomLineVia(event: any,product_util_id:number): void {
    this.objectToPrint.mrpBomLineVia.product_id=product_util_id;
    this.objectToPrint.mrpBomLineVia.product_qty=1;
    this.objectToPrint.mrpBomLineVia.product_uom_id=event.detail.value.id;
    this.objectToPrint.mrpBomLineVia.str_field_5=event.detail.value.name;
    // console.log('event ',event)
    // this.mrpBomlineInputVia.product_id=product_util_id;
    // this.mrpBomlineInputVia.product_qty=1;
    // this.mrpBomlineInputVia.product_uom_id=event.detail.value.id;
    // this.mrpBomlineInputVia.str_field_5=event.detail.value.name;
    // this.mrpBomLineVia.push(0,0,this.mrpBomlineInputVia);
  }

  setMrpBomLineInfusion(event: any,product_util_id:number): void {
    this.objectToPrint.mrpBomLineTinfusion.product_id=product_util_id;
    this.objectToPrint.mrpBomLineTinfusion.product_qty=1;
    this.objectToPrint.mrpBomLineTinfusion.product_uom_id=event.detail.value.id;
    this.objectToPrint.mrpBomLineTinfusion.str_field_5=event.detail.value.name;
    // this.opcionSeleccionada = event.detail.value; // Obtener el objeto completo
    // const mrpBomline:MrpBomLine = {
    //   product_id: 0,
    //   product_qty: 0,
    //   product_uom_id: 0,
    //   str_field_5: 'T. infusion'
    // }
    // mrpBomline.product_id=product_util_id;
    // mrpBomline.product_qty=1;
    // mrpBomline.product_uom_id=event.detail.value.id;
    // this.mrpBomLineInfusion.push(0,0,mrpBomline);
    //this.pushMrpBomLine(mrpBomline)
  }

  setConcentracionMg(product_util_id:number,cantidad:any,uom:number): void {
    this.objectToPrint.mrpBomLineConcentracionMg.product_id=product_util_id;
    this.objectToPrint.mrpBomLineConcentracionMg.product_qty=cantidad;
    this.objectToPrint.mrpBomLineConcentracionMg.product_uom_id=uom;
    this.objectToPrint.mrpBomLineConcentracionMg.str_field_5='Mg';
    // const mrpBomline:MrpBomLine = {
    //   product_id: 0,
    //   product_qty: 0,
    //   product_uom_id: 0,
    //   str_field_5: 'Mg'
    // }
    // mrpBomline.product_id=product_util_id;
    // mrpBomline.product_qty=cantidad;
    // mrpBomline.product_uom_id=uom;
    // this.mrpBomLineConcentracionMg.push(0,0,mrpBomline);
    // this.objectToPrint.concentracionMg=mrpBomline;
    // //this.pushMrpBomLine(mrpBomline)
  }

  setConcentracionMl(product_util_id:number,cantidad:any,uom:number): void {
    this.objectToPrint.mrpBomLineConcentracionMl.product_id=product_util_id;
    this.objectToPrint.mrpBomLineConcentracionMl.product_qty=cantidad;
    this.objectToPrint.mrpBomLineConcentracionMl.product_uom_id=uom;
    this.objectToPrint.mrpBomLineConcentracionMl.str_field_5='mL';
    // const mrpBomline:MrpBomLine = {
    //   product_id: 0,
    //   product_qty: 0,
    //   product_uom_id: 0,
    //   str_field_5: 'mL'
    // }
    // mrpBomline.product_id=product_util_id;
    // mrpBomline.product_qty=cantidad;
    // mrpBomline.product_uom_id=uom;
    // this.mrpBomLineConcentracionMl.push(0,0,mrpBomline);
    // this.objectToPrint.concentracionMl=mrpBomline;
    //this.pushMrpBomLine(mrpBomline)
  }

  setConcentracionUi(product_util_id:number,cantidad:any,uom:number): void {
    this.objectToPrint.mrpBomLineConcentracionUi.product_id=product_util_id;
    this.objectToPrint.mrpBomLineConcentracionUi.product_qty=cantidad;
    this.objectToPrint.mrpBomLineConcentracionUi.product_uom_id=uom;
    this.objectToPrint.mrpBomLineConcentracionUi.str_field_5='Ui';
    // const mrpBomline:MrpBomLine = {
    //   product_id: 0,
    //   product_qty: 0,
    //   product_uom_id: 0,
    //   str_field_5: ''
    // }
    // mrpBomline.product_id=product_util_id;
    // mrpBomline.product_qty=cantidad;
    // mrpBomline.product_uom_id=uom;
    // this.mrpBomLineConcentracionUi.push(0,0,mrpBomline);
    // this.objectToPrint.concentracionVf=mrpBomline;
    //this.pushMrpBomLine(mrpBomline)
  }

  // setDuracionFrio(product_util_id:number,cantidad:any,uom:number): void {
  //   this.objectToPrint.mrpBomLineTemperaturaFria.product_id=product_util_id;
  //   this.objectToPrint.mrpBomLineTemperaturaFria.product_qty=cantidad;
  //   this.objectToPrint.mrpBomLineTemperaturaFria.product_uom_id=uom;
  //   this.objectToPrint.mrpBomLineTemperaturaFria.str_field_5='mL';
  //   // const mrpBomline:MrpBomLine = {
  //   //   product_id: 0,
  //   //   product_qty: 0,
  //   //   product_uom_id: 0,
  //   //   str_field_5: ''
  //   // }
  //   // mrpBomline.product_id=product_util_id;
  //   // mrpBomline.product_qty=cantidad;
  //   // mrpBomline.product_uom_id=uom;
  //   // this.mrpBomLineConcentracionUi.push(0,0,mrpBomline);
  //   //this.pushMrpBomLine(mrpBomline)
  // }

  // setDuracionCaliente(product_util_id:number,cantidad:any,uom:number): void {
  //   this.objectToPrint.mrpBomLineTemperaturaCaliente.product_id=product_util_id;
  //   this.objectToPrint.mrpBomLineTemperaturaCaliente.product_qty=cantidad;
  //   this.objectToPrint.mrpBomLineTemperaturaCaliente.product_uom_id=uom;
  //   this.objectToPrint.mrpBomLineTemperaturaCaliente.str_field_5='mL';
  //   // const mrpBomline:MrpBomLine = {
  //   //   product_id: 0,
  //   //   product_qty: 0,
  //   //   product_uom_id: 0,
  //   //   str_field_5: ''
  //   // }
  //   // mrpBomline.product_id=product_util_id;
  //   // mrpBomline.product_qty=cantidad;
  //   // mrpBomline.product_uom_id=uom;
  //   // this.mrpBomLineConcentracionUi.push(0,0,mrpBomline);
  //   //this.pushMrpBomLine(mrpBomline)
  // }

  // setObservaciones(product_util_id:number,cantidad:any,uom:number): void {
  //   this.objectToPrint.bservaciones.product_id=product_util_id;
  //   this.objectToPrint.mrpBomLineTemperaturaObservaciones.product_qty=cantidad;
  //   this.objectToPrint.mrpBomLineTemperaturaObservaciones.product_uom_id=uom;
  //   this.objectToPrint.mrpBomLineTemperaturaObservaciones.str_field_5='mL';
  //   // const mrpBomline:MrpBomLine = {
  //   //   product_id: 0,
  //   //   product_qty: 0,
  //   //   product_uom_id: 0,
  //   //   str_field_5: ''
  //   // }
  //   // mrpBomline.product_id=product_util_id;
  //   // mrpBomline.product_qty=cantidad;
  //   // mrpBomline.product_uom_id=uom;
  //   // this.mrpBomLineConcentracionUi.push(0,0,mrpBomline);
  //   //this.pushMrpBomLine(mrpBomline)
  // }

  // clear(){
  //   this.bom={
  //     id: 0,
  //     product_tmpl_id:[0,''],
  //     name: '',
  //     description: '',
  //     create_uid: [0, ''],
  //     categ_id: [0, ''],
  //     default_code: false,
  //     list_price: 0,
  //     qty_available: 0,
  //     image_1920: false,
  //     presentacion: 0,
  //     via_de_administracion:0,
  //     vehicle: 0,
  //     volumen_final: 0,
  //     concentracion_mg: 0,
  //     duracionFrio: undefined,
  //     duracionCaliente: undefined,
  //     observaciones: ''
  //   }
  //   this.selectedProductToHighlight=0;
  // }

  // selectedProduct:Mix={
  //   id: 0,
  //   product_tmpl_id: [0, ''],
  //   name: '',
  //   description: '',
  //   create_uid: [0, ''],
  //   categ_id: [0, ''],
  //   default_code: false,
  //   list_price: 0,
  //   qty_available: 0,
  //   image_1920: '',
  //   presentacion: 0,
  //   vehicle: 0,
  //   via_de_administracion: 0,
  //   volumen_final: undefined,
  //   concentracion_mg: undefined,
  //   duracionFrio: undefined,
  //   duracionCaliente: undefined,
  //   observaciones: ''
  // }

  // //pasa la mix completa
  // highlightedProduct(mix:Mix){
  //   this.selectedProduct=mix;
  //   console.log('seleccionado',this.selectedProduct)
  // }

  //selectedBaseName: number;

  selectedProductCantidad:number=0;

  fillCantidad(event) {
    // Manejar el cambio aquí
    //console.log(event.detail.value);
    console.log('cantidad ', event.detail.value)
    this.selectedProductCantidad=event.detail.value;
  }

  // // crear draftLine
  // fillCantidad(event: any) {
  //   console.log('cantidad ', event.detail.value)
  //   this.selectedProductCantidad=event.detail.value;
  // }






  //==================================
  // GranDraft
  // Crear la GranDraft
  //==================================


  getGranWhereStateTags(){
    this.granService.get_records_where_state_tags(this.storedObject.id,this.storedObject.string).subscribe({
     next: (response: any) => {
        this.grandList = response.result;
        //console.log('List complete',this.grandList); // Log on successful response
        if(this.grandList.length>0){
          let idGrant=0
          this.grandList.forEach((item, index) => {
            idGrant=item.id
          });
          this.getDraftsBelongToThisGran(idGrant);
        }else{
          console.log('cannot find any gran-list => creating one!');
          alert('no hay ordenes para etiquetado');
          //this.createGran();
        }
      },
      error: (error: any) => {
        console.log('Error: ' + error);
        console.log('List complete'); // Log on error
      },
      complete: () => {
        // You can omit this if you are logging in next and error
      }
    });
  }



  updateGranStateToProduction(){
    this.granService.updateGranStateToProduction(this.storedObject.id,this.storedObject.string,this.granId).subscribe({
      next: (response: any) => {
        console.log('updateGranBoolField1 ',response);
        console.log('updateGranBoolField1 result: ',response);
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        //console.log('modelA complete');
        this.visibilityButtonConfirm = true;
      }
    });
  }

  getDraftsBelongToThisGran(granId:number){
    this.saleOrderService.getDraftsBelongToThisGran(this.storedObject.id,this.storedObject.string,granId).subscribe({
      next: (response: any) => {
        this.drafts=response.result;
        //console.log('getDrafts ',this.drafts);
        this.getSaleOrderLines();
        this.getMrpBomLines();
        this.getMrpBoms();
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
  getSaleOrderLines(){
    this.saleOrderService.getAllSaleOrderLines(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        this.serverSaleOrderLineList=response.result;
        console.log('all server SaleOrderLines response : ',response.result);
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

  editarDraftHeaders(draft:any){
    this.draftLocal=draft;
  }

  saveDraftHeadersInRemoteServer(draft:any){
    this.saleOrderService.saveDraftHeadersInRemoteServer(this.storedObject.id,this.storedObject.string,draft).subscribe({
      next: (response: any) => {
        //this.drafts=response.result;
        //console.log('editarDraftHeaders: ',response);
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

  deleteDraftById(id:number){
    this.saleOrderService.deleteDraftById(this.storedObject.id,this.storedObject.string,id).subscribe({
      next: (response: any) => {
        //this.drafts=response.result;
        console.log('deleteDraftById response: ',response);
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

  deleteDraft(granId:number,dr:SaleOrderDraft){
    this.mrpBomService.getIdsToDeleteBYDRAFTOJO(this.storedObject.id,this.storedObject.string,dr.id).subscribe({
      next: (response: any) => {
        //this.drafts=response.result;
        console.log('getIdsToDeleteBYDRAFTOJO ',response);
        this.mrpBomService.deleteIds(this.storedObject.id,this.storedObject.string,response.result).subscribe({
          next: (response: any) => {
            //this.drafts=response.result;
            console.log('deleteIds response ',response);
            this.deleteDraftById(dr.id)
            //this.modelA = response.result;
          },
          error: (error: any) => {
            //alert('Error: ' + error);
            console.log('Error: ' + error);
          },
          complete: () => {
            //console.log('deleteMrpBom complete');
          }
        });
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        //console.log('deleteMrpBom complete');
      }
    });

  }


  




  //###########################
  //draft detalles
  //###########################

  saleOrderLine={
    order_id:0,
    product_id:0,
    product_uom_qty:0,
  }
  addSaleOrderLine(){
    this.saleOrderLine.order_id=this.draftLocal.id;
    this.saleOrderLine.product_id=this.objectToPrint.mrpBom.product_id[0];
    this.saleOrderLine.product_uom_qty=this.selectedProductCantidad;
    this.saleOrderService.addSaleOrderLine(this.storedObject.id,this.storedObject.string,this.saleOrderLine).subscribe({
      next: (response: any) => {
        console.log('addSaleOrderLine: ',response.result);
        //console.log('addSaleOrderLine response mili2: ',response.result);
        //registrar detalleDraft
        this.getGranWhereStateTags();
        //this.clearUi();
        //this.modelA = response.result;
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        //console.log('createMrpBom complete');
      }
    });
  }

  deleteSaleOrderLine(granId:number,dr:SaleOrderDraft,sol:any){
    this.saleOrderService.deleteSaleOrderLineById(this.storedObject.id,this.storedObject.string,sol.id).subscribe({
      next: (response: any) => {
        console.log('deleteSaleOrderLineById: ',response.result)
        //this.drafts=response.result;
        //console.log('deleteSaleOrderLineById ',response);
        //this.modelA = response.result;
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        //console.log('deleteMrpBom complete');
      }
    });
  }

  deleteOrderLineAndMrpBom(granId:number,dr:SaleOrderDraft,sol:any){
    console.log('sol es: ',sol)
    console.log('order_id: ',sol.order_id[0])
    console.log('product_id: ',sol.product_id[0])
    this.mrpBomService.getIdsToDelete(this.storedObject.id,this.storedObject.string,sol.order_id[0],sol.product_id[0]).subscribe({
      next: (response: any) => {
        //this.drafts=response.result;
        console.log('getIdsToDelete ',response);
        this.mrpBomService.deleteIds(this.storedObject.id,this.storedObject.string,response.result).subscribe({
          next: (response: any) => {
            //this.drafts=response.result;
            console.log('deleteIds response david',response);
            this.deleteSaleOrderLine(granId,dr,sol)
            //this.deleteDraftById(dr.id)
            //this.modelA = response.result;
          },
          error: (error: any) => {
            //alert('Error: ' + error);
            console.log('Error: ' + error);
          },
          complete: () => {
            //console.log('deleteMrpBom complete');
          }
        });
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        //console.log('deleteMrpBom complete');
      }
    });

  }


  

  //==================================== 
  //create mrpBom
  //====================================

  // createMrpBomHelper(){
  //   this.setConcentracionMg(272,this.concentracionMg.product_qty,2);
  //   this.setConcentracionMl(273,this.concentracionMl.product_qty,6);
  //   this.setConcentracionUi(274,this.concentracionVf.product_qty,13);
  //   this.setDuracionCaliente(275,this.concentracionVf.product_qty,14);
  //   this.setDuracionFrio(276,this.concentracionVf.product_qty,15);
  //   if(this.selectedProduct.id>0){
  //     if(this.selectedProductCantidad==0){
  //       alert('no se ha seleccionado ningun medicamento')
  //       return
  //     }
  //     this.createMrpBom();
  //   }else{
  //     alert('no se ha seleccionado ningun medicamento')
  //   }
  // }

  // createMrpBom(){
  //   this.mrpBomLinesMadre.push(this.mrpBomLinePresentacion);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineVehicle);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineVia);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineConcentracionMg);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineConcentracionMl);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineConcentracionUi);
  //   this.mrpBomService.createMrpBomConTodosLosJuguetes(this.storedObject.id,this.storedObject.string,this.selectedProduct.product_tmpl_id[0],this.selectedProductCantidad,this.mrpBomLinesMadre,this.draftLocal,this.temperaturaCaliente,this.temperaturaFria,this.selectedProduct.observaciones).subscribe({
  //     next: (response: any) => {
  //       //registrar detalleDraft
  //       //PROBAR HASTA AQUI
  //       //this.addSaleOrderLine()
  //       console.log('peticion, createMrpBom response: ',response.result);
  //       //this.modelA = response.result;
  //     },
  //     error: (error: any) => {
  //       //alert('Error: ' + error);
  //       console.log('Error: ' + error);
  //       alert('no se pudo editar mrpBom')
  //     },
  //     complete: () => {
  //       //console.log('createMrpBom complete');
  //       //this.agregarProductoAlaDraft(this.product_tmpl_id)
  //     }
  //   });
  // }

  serverMrpBomList:any[]=[];
  getMrpBoms(){
    this.mrpBomService.getMrpBoms(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        this.serverMrpBomList=response.result;
        //console.log('serverMrpBomList response : ',response);
        console.log('serverMrpBomList response result : ',response.result);
        //console.log('getMrpBomLines: ',this.serverMrpBomLineList);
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


  //######################
  //mrp bom lines
  //######################

  serverMrpBomLineList:any[]=[];
  getMrpBomLines(){
    this.mrpBomService.getMrpBomLines(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        this.serverMrpBomLineList=response.result;
        console.log('all server MrpBomLines response : ',response.result);
        //console.log('getMrpBomLines: ',this.serverMrpBomLineList);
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

  //editingBomId=0;
  // editingBomProductQty=0;
  currentClickedId: number | null = null;
  editBomMode(gran_id:number,draft:SaleOrderDraft,sol:any,event: Event){
    //this.clearUi();
    console.log('editBomMode draftx: ',draft)
    console.log('editBomMode solx: ',sol)
    this.currentClickedId = sol.id;
    this.objectToPrint.granId=gran_id;
    this.objectToPrint.draft=draft;
    this.objectToPrint.sol=sol;
    //console.log('serverMrpBomLineList: ',this.serverMrpBomLineList)
    this.serverMrpBomList.forEach((item, index) => {
      //console.log('item',item);
      //console.log('item2',item);
      if(item.int_field_1 == draft.id && item.product_tmpl_id[0]==sol.product_id[0]){
          //console.log('Eureka hay una mezcla coincide',  item)
          //this.editingBomId=item.id;
          //this.highlightedProduct
          this.objectToPrint.mrpBom=item;
          // this.editingBomProductQty=item.product_qty;
          this.selectedProductCantidad=item.product_qty;
          this.serverMrpBomLineList.forEach((bomLine, indice) => {
            //console.log(`Índice: ${indice}, bomLine: ${bomLine}`);
            if(bomLine.bom_id[0]==item.id){
              //console.log('Eureka esta es una de las lineas de la mrpBom',  item)
              //console.log('la bomLine leticia es: ',bomLine)
              //this.objectToPrint.objectToPrintMrpBomLines.push(bomLine);
              if(bomLine.product_id[0]==265){
                this.objectToPrint.mrpBomLinePresentacion.product_id=bomLine.product_id[0];
                this.objectToPrint.mrpBomLinePresentacion.product_qty=1;
                this.objectToPrint.mrpBomLinePresentacion.product_uom_id=bomLine.product_uom_id[0];
                this.objectToPrint.mrpBomLinePresentacion.str_field_5=bomLine.product_uom_id[1];
                //console.log('mrpBomlineInputPresentacion es: ',this.mrpBomlineInputPresentacion)
                //this.mrpBomLinePresentacion.push(0,0,this.mrpBomlineInputPresentacion);
                //this.objectToPrint.mrpBomLinePresentacion=this.mrpBomlineInputPresentacion;
                //this.objectToPrint.mrpBomLines.presentacion=this.mrpBomlineInputPresentacion;
              }
              if(bomLine.product_id[0]==267){
                this.objectToPrint.mrpBomLineVehiculo.product_id=bomLine.product_id[0];
                this.objectToPrint.mrpBomLineVehiculo.product_qty=1;
                this.objectToPrint.mrpBomLineVehiculo.product_uom_id=bomLine.product_uom_id[0];
                this.objectToPrint.mrpBomLineVehiculo.str_field_5=bomLine.product_uom_id[1];
                //this.mrpBomLineVehicle.push(0,0,this.mrpBomlineInputVehiculo);
              }
              if(bomLine.product_id[0]==266){
                this.objectToPrint.mrpBomLineVia.product_id=bomLine.product_id[0];
                this.objectToPrint.mrpBomLineVia.product_qty=1;
                this.objectToPrint.mrpBomLineVia.product_uom_id=bomLine.product_uom_id[0];
                this.objectToPrint.mrpBomLineVia.str_field_5=bomLine.product_uom_id[1];
                //this.mrpBomLineVia.push(0,0,this.mrpBomlineInputVia);
              }
              if(bomLine.product_id[0]==272){
                this.concentracionMg.product_qty=bomLine.product_qty;
              }
              if(bomLine.product_id[0]==273){
                this.concentracionMl.product_qty=bomLine.product_qty;
              }
              if(bomLine.product_id[0]==274){
                this.concentracionVf.product_qty=bomLine.product_qty;
              }
              //hacer visible el boton de impresion 
              if(this.objectToPrint.mrpBom.str_field_1.length>0 
                && this.objectToPrint.mrpBom.str_field_2.length>0
                && this.objectToPrint.mrpBom.str_field_3.length>0){
                this.visibilityButtonPrint=true;
              }
            }

          }); 
      }else{
        //alert('no se hea encontrado ninguna bom que coincida ')
      }
    });
    console.log('MrpBomx ',this.objectToPrint.mrpBom);
    console.log('Vehiculo ',this.objectToPrint.mrpBomLineVehiculo);  
    console.log('Via ',this.objectToPrint.mrpBomLineVia);  
    console.log('Concentracion mg: ',this.objectToPrint.mrpBomLineConcentracionMg);
    //console.log('this.objectToPrint.objectToPrintMrpBomLines ',this.objectToPrint.objectToPrintMrpBomLines)  
  }

  visibilityButtonPrint:boolean=false;

  updateBomHelper(){
    //en vez de editar /put lo que hago es eliminar la bom vieja y su lineas y crear una nueva, es mas eficiente y menos riesgoso
    //delete bom
    if(!this.storedObject.id)
      return
    if(!this.storedObject.string)
      return
    if(this.objectToPrint.mrpBom.id>1){
      this.mrpBomService.deleteMrpBom(this.storedObject.id,this.storedObject.string,this.objectToPrint.mrpBom.id).subscribe({
        next: (response: any) => {
          console.log('deleteMrpBom : ',response.result);
          if(response.result==true){
            this.updateCreateMrpBomHelper();
          }
          //console.log('getMrpBomLines: ',this.serverMrpBomLineList);
        },
        error: (error: any) => {
          //alert('Error: ' + error);
          console.log('Error: ' + error);
        },
        complete: () => {
          //console.log('getDrafts complete');
        }
      });
    }else{
      this.updateCreateMrpBomHelper();
    }
    //this.updateCreateMrpBomHelper();
  }

  updateCreateMrpBomHelper(){
    this.setConcentracionMg(272,this.concentracionMg.product_qty,2);
    this.setConcentracionMl(273,this.concentracionMl.product_qty,6);
    this.setConcentracionUi(274,this.concentracionVf.product_qty,13);
    //this.setDuracionCaliente(275,this.concentracionVf.product_qty,14);
    //this.setDuracionFrio(276,this.concentracionVf.product_qty,15);
    const productId=this.objectToPrint.sol.product_id[0];
    if(this.objectToPrint.sol.product_id[0]>0){
      if(this.selectedProductCantidad==0){
        alert('no se ha seleccionado ningun medicamento2')
        return
      }
      this.updateCreateMrpBom();
    }else{
      alert('no se ha seleccionado ningun medicamento2')
    }
  }

  updateCreateMrpBom(){
    // this.mrpBomLinesMadre.push();
    // this.mrpBomLinesMadre.push(this.mrpBomLineVehicle);
    // this.mrpBomLinesMadre.push(this.mrpBomLineVia);
    // this.mrpBomLinesMadre.push(this.mrpBomLineConcentracionMg);
    // this.mrpBomLinesMadre.push(this.mrpBomLineConcentracionMl);
    // this.mrpBomLinesMadre.push(this.mrpBomLineConcentracionUi);

    if(this.objectToPrint.sol.product_id[0]<1)
      return
    if(this.selectedProductCantidad<1)
      return
    if(this.objectToPrint.draft.id<1)
      return
    if(this.objectToPrint.mrpBom.str_field_1.length<1)
      return
    if(this.objectToPrint.mrpBom.str_field_2.length<1)
      return
    if(this.objectToPrint.mrpBom.str_field_3.length<1)
      return
    if(this.objectToPrint.mrpBomLinePresentacion.product_id<1)
      return
    if(this.objectToPrint.mrpBomLinePresentacion.product_uom_id<1)
      return
    if(this.objectToPrint.mrpBomLinePresentacion.str_field_5.length<1)
      return
    this.mrpBomService.createMrpBomConTodosLosJuguetes2(this.storedObject.id,this.storedObject.string,this.objectToPrint.sol.product_id[0],this.selectedProductCantidad,this.mrpBomLinesMadre,this.objectToPrint.draft,this.objectToPrint.mrpBom.str_field_1,this.objectToPrint.mrpBom.str_field_2,this.objectToPrint.mrpBom.str_field_3,
      this.objectToPrint.mrpBomLinePresentacion,this.objectToPrint.mrpBomLineVehiculo,this.objectToPrint.mrpBomLineVia,
      this.objectToPrint.mrpBomLineConcentracionMg,this.objectToPrint.mrpBomLineConcentracionMl,this.objectToPrint.mrpBomLineConcentracionUi
      ).subscribe({
      next: (response: any) => {
        //registrar detalleDraft
        //PROBAR HASTA AQUI
        //this.addSaleOrderLine()
        console.log('peticion, createMrpBom response: ',response.result);
        console.log('peticion, createMrpBom response: ',response.result);
        //window.location.reload();
        //this.modelA = response.result;
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
        alert('no se pudo editar mrpBom')
      },
      complete: () => {
        //console.log('createMrpBom complete');
        //this.agregarProductoAlaDraft(this.product_tmpl_id)
      }
    });
  }


  buildObjectToPrint(){
    this.objectToPrint.cantidad=this.selectedProductCantidad;
    this.objectToPrint=this.objectToPrint;
    this.objectToPrint.qfLibera='Dewin Marquez';
    this.objectToPrint.qfElabora='Dayanis Manjarres';
    //this.objectToPrint.mrpBomLinesMadre=this.mrpBomLinesMadre;
    // this.mixes.forEach((item, index) => {
    //   // if(item)
    //   //1095
    // });
    // this.objectToPrint.mrpBomId=this.editingBomId;
    localStorage.setItem('objectToPrint', JSON.stringify(this.objectToPrint));
    this.router.navigateByUrl('/app/tabs/about');
  }
 













  //common
  // get defaults to set sesion
  storedObject:any;
  grandList:any[]=[]

  setSesion(){
    const storedObject = localStorage.getItem('myObjectKey');
    if (storedObject) {
      const myObject = JSON.parse(storedObject);
      //console.log(myObject);
      this.storedObject=myObject;
      //console.log('stored Object',this.storedObject)
    }
    if(this.storedObject.id>0,this.storedObject.string.length>0){
    }else{
      this.router.navigateByUrl('/login');
    }
  }

  getRemoteProducts(){
    this.opportunityService.getProductTypeConsumable(this.storedObject.id,this.storedObject.string).subscribe(
      (response:any) => {
        //console.log('productos consu response:', response);
        this.mixes=response.result;
        console.log('productos consu', this.mixes);
        this.filteredMixes=this.mixes;
        this.getVehicles();
        this.getPresentaciones();
        this.getVias();
      },
      (error) => {
        console.error('productos-error:', error);
      }
    );
  }

  getVehicles(){
    this.opportunityService.getWomRelatedToACategory(this.storedObject.id,this.storedObject.string,10).subscribe(
      (response:any) => {
        //console.log('vehiculos response:', response);
        this.vehiculos=response.result;
      },
      (error) => {
        console.error('vehiculos-error:', error);
      }
    );
  }

  getPresentaciones(){
    this.opportunityService.getWomRelatedToACategory(this.storedObject.id,this.storedObject.string,8).subscribe(
      (response:any) => {
        //console.log('presentacion response:', response);
        this.presentaciones=response.result;
      },
      (error) => {
        console.error('presentacion-error:', error);
      }
    );
  }

  getVias(){
    this.opportunityService.getWomRelatedToACategory(this.storedObject.id,this.storedObject.string,7).subscribe(
      (response:any) => {
        //console.log('vias response:', response);
        this.vias=response.result;
      },
      (error) => {
        console.error('vias-error:', error);
      }
    );
  }

  getTinfusion(){
    this.opportunityService.getWomRelatedToACategory(this.storedObject.id,this.storedObject.string,9).subscribe(
      (response:any) => {
        //console.log('tinfusion response:', response);
        this.tinfusion=response.result;
      },
      (error) => {
        console.error('tinfusion-error:', error);
      }
    );
  }

  getDraft(){
    //console.log('stroredObject es: ',this.storedObject)
    this.saleOrderService.getDraftByID(this.storedObject.id,this.storedObject.string,Number(localStorage.getItem('draftId'))).subscribe({
      next: (response: any) => {
        //this.modelA = response.result;
        //console.log('getDraftByID response',response);
        //console.log('getDraftByID response2',response.result);
        this.draftLocal=response.result;
      },
      error: (error: any) => {
        //alert('Error: ' + error);
        console.log('Error: ' + error);
      },
      complete: () => {
        console.log('modelA complete');
      }
    });
  }
  




  //==============================
  // validaciones UI
  //=============================
  validateifConcentracionMgIsNumber(event: any) {
    const pattern = /^[0-9]*$/; // Solo números
    const inputChar = event.detail.value;
    // Validar si el valor coincide con el patrón
    this.isValid = pattern.test(inputChar);
    if (!this.isValid) {
      // Remover caracteres no válidos
      //this.numero = inputChar.replace(/[^0-9]/g, '');
      this.numero='0';
      this.concentracionMg.product_qty=0;
    }else{
      if(!Number(this.numero)){
        this.concentracionMg.product_qty=0
      }
      this.concentracionMg.product_qty = Number(event.detail.value);
    }
  }

  validateifConcentracionMlIsNumber(event: any) {
    const pattern = /^[0-9]*$/; // Solo números
    const inputChar = event.detail.value;
    // Validar si el valor coincide con el patrón
    this.isValid = pattern.test(inputChar);
    if (!this.isValid) {
      // Remover caracteres no válidos
      //this.numero = inputChar.replace(/[^0-9]/g, '');
      this.numeroMl='0';
      this.concentracionMl.product_qty=0;
    }else{
      if(!Number(this.numeroMl)){
        this.concentracionMl.product_qty=0
      }
      this.concentracionMl.product_qty = Number(event.detail.value);
    }
  }

  validateifConcentracionVfIsNumber(event: any) {
    const pattern = /^[0-9]*$/; // Solo números
    const inputChar = event.detail.value;
    // Validar si el valor coincide con el patrón
    this.isValid = pattern.test(inputChar);
    if (!this.isValid) {
      // Remover caracteres no válidos
      //this.numero = inputChar.replace(/[^0-9]/g, '');
      this.numeroVf='0';
      this.concentracionVf.product_qty=0;
    }else{
      if(!Number(this.numeroVf)){
        this.concentracionVf.product_qty=0
      }
      this.concentracionVf.product_qty = Number(event.detail.value);
    }
  }

  filterProducts(event: KeyboardEvent){
    //console.log('event value',(event.target as HTMLInputElement).value)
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

  ngOnChanges(changes: any) {
    console.log('ngOnChanges: Cambios en las propiedades de entrada:', changes);
    alert('ngOnChanges: OJO se disparo Cambios en las propiedades de entrada:');
  }


  //###################
  //UTILS
  //###################

  visibilityButtonConfirm=true;
  doubleCheck(){
    this.visibilityButtonConfirm = false;
  }

  // clearUi(){
  //   this.mrpBomLinesMadre=[];
  //   this.mrpBomLinePresentacion=[];
  //   this.mrpBomLineVehicle=[];
  //   this.mrpBomLineInfusion=[];
  //   this.mrpBomLineVia=[];
  //   this.mrpBomLineConcentracionMg=[];
  //   this.mrpBomLineConcentracionMl=[];
  //   this.mrpBomLineConcentracionUi=[];
  //   this.baseNameCants=[
  //     { "id": 1, "name": "1" },
  //     { "id": 2, "name": "2" },
  //     { "id": 3, "name": "3" },
  //     { "id": 4, "name": "4" },
  //     { "id": 5, "name": "5" }
  //   ];
  //   this.mrpBomlineInputPresentacion = {
  //     product_id: 0,
  //     product_qty: 0,
  //     product_uom_id: 0,
  //     str_field_5: '',
  //   }
  //   this.mrpBomlineInputVehiculo = {
  //     product_id: 0,
  //     product_qty: 0,
  //     product_uom_id: 0,
  //     str_field_5: '',
  //   }
  //   this.mrpBomlineInputVia = {
  //     product_id: 0,
  //     product_qty: 0,
  //     product_uom_id: 0,
  //     str_field_5: '',
  //   }
  //   this.numero='';
  //   this.numeroMl='';
  //   this.numeroVf='';
  //   this.numeroTc='';
  //   this.numeroTf='';
  //   this.isValid = true;
  //   this.isMlValid= true;
  //   this.isVfValid= true;
  //   this.concentracionMg = {
  //     product_id: 0,
  //     product_qty: 0,
  //     product_uom_id: 0,
  //   }
  //   this.concentracionMl = {
  //     product_id: 0,
  //     product_qty: 0,
  //     product_uom_id: 0,
  //   }
  //   this.concentracionVf = {
  //     product_id: 0,
  //     product_qty: 0,
  //     product_uom_id: 0,
  //   }
  //   this.temperaturaCaliente='';
  //   // this.temperaturaCaliente = {
  //   //   product_id: 0,
  //   //   product_qty: 0,
  //   //   product_uom_id: 0,
  //   // }
  //   this.temperaturaFria='';
  //   // this.temperaturaFria = {
  //   //   product_id: 0,
  //   //   product_qty: 0,
  //   //   product_uom_id: 0,
  //   // }
  // }
  // clearController(){
  //   this.objectToPrint={
  //     granId:0,
  //     sol:{
  //       id: 0,
  //       order_id: [0,''],
  //       product_id: [0,''],
  //       productUomQty: 0,
  //       priceUnit: 0,
  //       discount: 0
  //     },
  //     mrpBomId:0,
  //     mrpBom:{
  //       id: 0,
  //       analytic_distribution: false,
  //       analytic_distribution_search: false,
  //       analytic_precision: 0,
  //       message_is_follower: false,
  //       message_follower_ids: [],
  //       message_partner_ids: [],
  //       message_ids: [],
  //       has_message: false,
  //       message_needaction: false,
  //       message_needaction_counter: 0,
  //       message_has_error: false,
  //       message_has_error_counter: 0,
  //       message_attachment_count: 0,
  //       website_message_ids: [],
  //       message_has_sms_error: false,
  //       code: false,
  //       active: false,
  //       type: '',
  //       product_tmpl_id: [0,''],
  //       product_id: false,
  //       bom_line_ids: [],
  //       byproduct_ids: [],
  //       product_qty: 0,
  //       product_uom_id: [0,''],
  //       product_uom_category_id: [0,''],
  //       sequence: 0,
  //       operation_ids: [],
  //       ready_to_produce: '',
  //       picking_type_id: false,
  //       company_id: [0,''],
  //       consumption: '',
  //       possible_product_template_attribute_value_ids: [],
  //       allow_operation_dependencies: false,
  //       produce_delay: 0,
  //       days_to_prepare_mo: 0,
  //       display_name: '',
  //       create_uid: [0,''],
  //       create_date: '',
  //       write_uid: [0,''],
  //       write_date: '',
  //       analytic_distribution_text: false,
  //       analytic_account_ids: [],
  //       str_field_1: false,
  //       str_field_2: false,
  //       str_field_3: false,
  //       str_field_4: false,
  //       str_field_5: false,
  //       bool_field_1: false,
  //       bool_field_2: false,
  //       bool_field_3: false,
  //       bool_field_4: false,
  //       bool_field_5: false,
  //       sale_image_1920: false,
  //       int_field_1: 0,
  //       int_field_2: 0,
  //       int_field_3: 0,
  //       int_field_4: 0,
  //       int_field_5: 0
  //     },
  //     draft:{
  //       id: 0,
  //       int_field_1: 0,
  //       patient_name: '',
  //       patient_type_document: 0,
  //       patient_dni: '',
  //       patient_area: ''
  //     },
  //     cantidad:{},
  //     via:{},
  //     objectToPrintMrpBomLines:[],
  //     mrpBomLinesMadre:{},
  //     concentracionMg:{},
  //     concentracionMl:{},
  //     concentracionVf:{},
  //     temperaturaCaliente:'',
  //     temperaturaFria:'',
  //     observaciones:'',
  //     qfLibera:'',
  //     qfElabora:''
  //   }
  // }


}

































  // validateIfTemperaturaCalienteIsNumber(event: any) {
  //   const pattern = /^[0-9]*$/; // Solo números
  //   const inputChar = event.detail.value;
  //   // Validar si el valor coincide con el patrón
  //   this.isValid = pattern.test(inputChar);
  //   if (!this.isValid) {
  //     // Remover caracteres no válidos
  //     //this.numero = inputChar.replace(/[^0-9]/g, '');
  //     this.numeroTc='0';
  //     this.temperaturaCaliente.product_qty=0;
  //   }else{
  //     if(!Number(this.numeroTc)){
  //       this.temperaturaCaliente.product_qty=0
  //     }
  //     this.temperaturaCaliente.product_qty = Number(event.detail.value);
  //   }
  // }
  
  // validateIfTemperaturaFriaIsNumber(event: any) {
  //   const pattern = /^[0-9]*$/; // Solo números
  //   const inputChar = event.detail.value;
  //   // Validar si el valor coincide con el patrón
  //   this.isValid = pattern.test(inputChar);
  //   if (!this.isValid) {
  //     // Remover caracteres no válidos
  //     //this.numero = inputChar.replace(/[^0-9]/g, '');
  //     this.numeroTf='0';
  //     this.temperaturaFria.product_qty=0;
  //   }else{
  //     if(!Number(this.numeroTf)){
  //       this.temperaturaFria.product_qty=0
  //     }
  //     this.temperaturaFria.product_qty = Number(event.detail.value);
  //   }
  // }

  // de aqui en adelante a las mezclas se le conoce como mix y a los medicamentos base como base (en el codigo del frontend)
  //draft:any;
  // retrievedNumber:number=0;
  // retrievedString:string='';
  // draftEditing:any={
  //   patient_name: '',
  //   patient_type_document: 1,
  //   patient_dni: '',
  //   patient_area: ''
  // }
  //soy_hr:boolean = false;
  //s:boolean = false;

  // setMrpBomLineVehiculo(event: any,product_util_id:number): void {
  //   this.opcionSeleccionada = event.detail.value; // Obtener el objeto completo
  //   const mrpBomline = {
  //     product_id: 0,
  //     product_qty: 0,
  //     product_uom_id: 0,
  //   }
  //   mrpBomline.product_id=product_util_id;
  //   mrpBomline.product_qty=1;
  //   mrpBomline.product_uom_id=event.detail.value.id;
  //   this.mrpBomLineVehicle.push(0,0,mrpBomline);
  //   //this.pushMrpBomLine(mrpBomline)
  // }

  // setMrpBomLineVia(event: any,product_util_id:number): void {
  //   this.opcionSeleccionada = event.detail.value; // Obtener el objeto completo
  //   const mrpBomline = {
  //     product_id: 0,
  //     product_qty: 0,
  //     product_uom_id: 0,
  //   }
  //   mrpBomline.product_id=product_util_id;
  //   mrpBomline.product_qty=1;
  //   mrpBomline.product_uom_id=event.detail.value.id;
  //   this.mrpBomLineVia.push(0,0,mrpBomline);
  //   //this.pushMrpBomLine(mrpBomline)
  // }

  // setObservaciones(product_util_id:number,cantidad:any,uom:number): void {
  //   const mrpBomline:MrpBomLine = {
  //     product_id: 0,
  //     product_qty: 0,
  //     product_uom_id: 0,
  //     str_field_5: ''
  //   }
  //   mrpBomline.product_id=product_util_id;
  //   mrpBomline.product_qty=cantidad;
  //   mrpBomline.product_uom_id=uom;
  //   this.mrpBomLineConcentracionUi.push(0,0,mrpBomline);
  //   //this.pushMrpBomLine(mrpBomline)
  // }

  // createGran(){
  //   this.granService.createGran(this.storedObject.id,this.storedObject.string).subscribe({
  //     next: (response: any) => {
  //       //console.log('id de la gran creada ',response.result);
  //       this.granId=response.result;
  //       //console.log('id pure de la gran creada ',this.granId);
  //       this.createDraft();
  //     },
  //     error: (error: any) => {
  //       //alert('Error: ' + error);
  //       console.log('Error: ' + error);
  //     },
  //     complete: () => {
  //       //console.log('gran complete');
  //     }
  //   });
  // }
  
  // createDraft(){
  //   this.saleOrderService.createQuotation(this.storedObject.id,this.storedObject.string,this.draftLocal,this.orderLines,this.granId).subscribe({
  //     next: (response: any) => {
  //       //console.log('id de la draft creada ',response);
  //       if(response.result>0){
  //         this.getDraftsBelongToThisGran(this.granId);
  //       }else{
  //         alert('unable to create draft after grand')
  //       }
  //     },
  //     error: (error: any) => {
  //       //alert('Error: ' + error);
  //       console.log('Error: ' + error);
  //     },
  //     complete: () => {
  //       //console.log('modelA complete');
  //     }
  //   });
  // }

  // deleteSaleOrderLineByDraftAndProduct(draftId:number,productId:any){
  //   this.saleOrderService.getIdsToDelete(this.storedObject.id,this.storedObject.string,draftId,productId).subscribe({
  //     next: (response: any) => {
  //       //this.drafts=response.result;
  //       console.log('saleOrderService.getIdsToDelete response:  ',response);
  //       //this.modelA = response.result;
  //     },
  //     error: (error: any) => {
  //       //alert('Error: ' + error);
  //       console.log('Error: ' + error);
  //     },
  //     complete: () => {
  //       //console.log('deleteMrpBom complete');
  //     }
  //   });
  // }
  // updateMrpBomHelper(){
  //   this.setConcentracionMg(272,this.concentracionMg.product_qty,2);
  //   this.setConcentracionMl(273,this.concentracionMl.product_qty,6);
  //   this.setConcentracionUi(274,this.concentracionVf.product_qty,13);
  //   this.setDuracionCaliente(275,this.concentracionVf.product_qty,14);
  //   this.setDuracionFrio(276,this.concentracionVf.product_qty,15);
  //   if(this.selectedProduct.id>0){
  //     if(this.selectedProductCantidad==0){
  //       alert('no se ha seleccionado ningun medicamento')
  //       return
  //     }
  //     this.updateMrpBom();
  //   }else{
  //     alert('no se ha seleccionado ningun medicamento')
  //   }
  // }

  // updateMrpBom(){
  //   this.mrpBomLinesMadre.push(this.mrpBomLinePresentacion);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineVehicle);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineVia);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineConcentracionMg);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineConcentracionMl);
  //   this.mrpBomLinesMadre.push(this.mrpBomLineConcentracionUi);
  //   let arrayIdsLineasQueSeVanAModificar = [];
  //   this.mrpBomLinesMadre.forEach((item, index) => {
  //     arrayIdsLineasQueSeVanAModificar.push(item.id);
  //   });
  //   if(this.objectToPrint.mrpBom.id>0){
  //     this.mrpBomService.updateMrpBom(this.storedObject.id,this.storedObject.string,this.objectToPrint.mrpBom.id,this.selectedProductCantidad,arrayIdsLineasQueSeVanAModificar,this.mrpBomLinesMadre,this.temperaturaCaliente,this.temperaturaFria,this.selectedProduct.observaciones).subscribe({
  //       next: (response: any) => {
  //         //registrar detalleDraft
  //         this.addSaleOrderLine()
  //         console.log('peticion, createMrpBom response: ',response.result);
  //         //this.modelA = response.result;
  //       },
  //       error: (error: any) => {
  //         //alert('Error: ' + error);
  //         console.log('Error: ' + error);
  //       },
  //       complete: () => {
  //         //console.log('createMrpBom complete');
  //         //this.agregarProductoAlaDraft(this.product_tmpl_id)
  //       }
  //     });
  //   }else{
  //     alert('id de la mezcla es Zero')
  //   }
    
  // }