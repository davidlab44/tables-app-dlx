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

  constructor(public confData: ConferenceData,
    private opportunityService: OpportunityService,
    private saleOrderService:SaleOrderService,
    public router: Router,
    public routerOutlet: IonRouterOutlet,
    public toastCtrl: ToastController,
    private mrpBomService:MrpBomService,
    private granService:GranService) {}
  ionViewWillLeave(): void {
    throw new Error('Method not implemented.');
  }
  ionViewWillEnter(): void {
    throw new Error('Method not implemented.');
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
      this.getGranWhereStateTags();
    }else{
      this.router.navigateByUrl('/login');
    }
  }

  getGranWhereStateTags(){
    this.granService.get_records_where_state_tags(this.storedObject.id,this.storedObject.string).subscribe({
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

  navigateToTags(){
    this.router.navigateByUrl('/app/tabs/tags');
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
