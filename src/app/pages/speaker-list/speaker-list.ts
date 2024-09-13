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

@Component({
  selector: 'page-speaker-list',
  templateUrl: 'speaker-list.html',
  styleUrls: ['./speaker-list.scss'],
})
export class SpeakerListPage implements OnInit,ViewWillEnter,ViewDidEnter,ViewWillLeave {
  @ViewChild('scheduleList', { static: true }) scheduleList: IonList;

  speakers: any[] = [];
  ios:boolean=false;

  showSearchbar: boolean=false;
  queryText = '';

  patientData: boolean =false;
  dayIndex = 0;
 
  segment = 'all';
  excludeTracks: any = [];
  shownSessions: any = [];
  groups: any = [];
  confDate: string;
  opportunities: Opportunity[] = [];
  login:string = '';
  email:string = '';
  name:string = '';
  soy_hr:boolean = false;
  im_hr:boolean = false;
  s:boolean = false;
  have_a_workspace:boolean = false;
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

  constructor(public confData: ConferenceData) {}
  ionViewWillLeave(): void {
    throw new Error('Method not implemented.');
  }
  ionViewWillEnter(): void {
    throw new Error('Method not implemented.');
  }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  ionViewDidEnter() {
    this.confData.getSpeakers().subscribe((speakers: any[]) => {
      this.speakers = speakers;
    });
  }


  highlightThisOpportunity(opportunity:Opportunity){
    this.highlightedOpportunity =opportunity;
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

}
