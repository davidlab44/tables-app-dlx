import { Component, ViewChild, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, IonList, IonRouterOutlet, LoadingController, ModalController, ToastController, Config } from '@ionic/angular';
import { ConferenceData } from '../../providers/conference-data';
import { UserData } from '../../providers/user-data';
import { Opportunity, ProductData } from '../../interfaces/opportunity';
import { OpportunityService } from '../../services/opportunity.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { ViewWillEnter, ViewDidEnter, ViewWillLeave } from '@ionic/angular';
import { PosOrderService } from '../../services/pos-order.service';
import { StringDecoder } from 'string_decoder';

@Component({
  selector: 'page-kitchen',
  templateUrl: 'kitchen.html',
  styleUrls: ['./kitchen.scss'],
})
export class KitchenPage implements OnInit,ViewWillEnter,ViewDidEnter,ViewWillLeave {
  //@ViewChild('scheduleList', { static: true }) scheduleList: IonList;

  constructor(
  ) { }


  ngOnInit() {
    
  }

  ionViewWillEnter() {
    console.log('ionViewWillEnter');
  }

  ionViewDidEnter() {
    //this.setSesion();
  }

  ionViewWillLeave() {
    console.log('ionViewWillLeave');
  }

  ngDoCheck() {
  }


}