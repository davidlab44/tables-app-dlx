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
  selector: 'page-prod',
  templateUrl: 'prod.html',
  styleUrls: ['./prod.scss'],
})
export class ProdPage implements OnInit,ViewWillEnter,ViewDidEnter,ViewWillLeave {

  showSearchbar=false;
  ios=false;

  storedObject:any;
  grandList:any[]=[]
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
  ionViewWillLeave(): void {
    //throw new Error('Method not implemented.');
  }
  ionViewWillEnter(): void {
    //throw new Error('Method not implemented.');
  }

  //selectedValue: number | undefined;

  ngOnInit() {

  }

  ionViewDidEnter() {
    this.setSesion();
  }

  setSesion(){
    const storedObject = localStorage.getItem('myObjectKey');
    if (storedObject) {
      const myObject = JSON.parse(storedObject);
      //console.log(myObject);
      this.storedObject=myObject;
      //console.log('stored Object',this.storedObject)
    }
    if(this.storedObject.id>0,this.storedObject.string.length>0){
      this.getGranWhereStateProduction();
    }else{
      this.router.navigateByUrl('/login');
    }
  }

  getGranWhereStateProduction(){
    this.granService.get_records_where_state_production(this.storedObject.id,this.storedObject.string).subscribe({
     next: (response: any) => {
        this.grandList = response.result;
        //console.log('List complete',this.grandList); // Log on successful response
        // if(this.grandList.length>0){
        //   let idGrant=0
        //   this.grandList.forEach((item, index) => {
        //     idGrant=item.id
        //   });
        //   this.getDraftsBelongToThisGran(idGrant);
        // }else{
        //   console.log('cannot find any gran-list => creating one!');
        //   alert('no hay ordenes para etiquetado');
        //   //this.createGran();
        // }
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

  // getDraftsBelongToThisGran(granId:number){
  //   this.saleOrderService.getDraftsBelongToThisGran(this.storedObject.id,this.storedObject.string,granId).subscribe({
  //     next: (response: any) => {
  //       this.drafts=response.result;
  //       //console.log('getDrafts ',this.drafts);
  //       this.getSaleOrderLines();
  //       this.getMrpBomLines();
  //       this.getMrpBoms();
  //       //this.modelA = response.result;
  //     },
  //     error: (error: any) => {
  //       //alert('Error: ' + error);
  //       console.log('Error: ' + error);
  //     },
  //     complete: () => {
  //       console.log('getDrafts complete');
  //     }
  //   });
  // }

  navigateToProduction(gran:any){
    this.objectToPrint.granId=gran.id;
    localStorage.setItem('objectToPrint', JSON.stringify(this.objectToPrint));
    this.router.navigateByUrl('/app/tabs/production');
  }

  // getGransStateTag(){
  //   //console.log('stroredObject es: ',this.storedObject)
  //   this.saleOrderService.getDraftByID(this.storedObject.id,this.storedObject.string,Number(localStorage.getItem('draftId'))).subscribe({
  //     next: (response: any) => {
  //       this.gran=response.result;
  //     },
  //     error: (error: any) => {
  //       //alert('Error: ' + error);
  //       console.log('Error: ' + error);
  //     },
  //     complete: () => {
  //       console.log('modelA complete');
  //     }
  //   });
  // }

}
