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


  showSearchbar=false;
  ios=false;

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
    //this.setSesion();
  }

}
