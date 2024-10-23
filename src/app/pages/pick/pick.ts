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
  selector: 'page-pick',
  templateUrl: 'pick.html',
  styleUrls: ['./pick.scss'],
})
export class PickPage implements OnInit,ViewWillEnter,ViewDidEnter,ViewWillLeave {
  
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
  tinfus: Vehicle[] = [];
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
  typosDeIdentificaciones = [
    { "id": 1, "name": "Cedula de ciudadania" },
    { "id": 2, "name": "Tarjeta de identidad" },
    { "id": 3, "name": "Cedula de extranjeria" },
    { "id": 4, "name": "Pasaporte" },
    { "id": 5, "name": "Otro" },
  ];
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
  numeroinfusion: string;
  isValid: boolean = true;
  isTinfusionValid: boolean = true;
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
  temperaturaFria:string='';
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

  }

  ionViewDidEnter() {
    //this.setSesion();
  }

}
