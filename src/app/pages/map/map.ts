import { Component, ElementRef, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { ConferenceData } from '../../providers/conference-data';
import { Platform, ViewDidEnter, ViewWillLeave } from '@ionic/angular';
import { DOCUMENT} from '@angular/common';

import { darkStyle } from './map-dark-style';
import { SaleOrderService } from '../../services/sale-order.service';
import { Router } from '@angular/router';
import { AlertController, IonList, IonRouterOutlet, LoadingController, ModalController, ToastController, Config } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'page-map',
  templateUrl: 'map.html',
  styleUrls: ['./map.scss']
})
export class MapPage implements ViewDidEnter,AfterViewInit {
  @ViewChild('mapCanvas', { static: true }) mapElement: ElementRef;

  storedObject:any;
  drafts: any[] = [];
  ios=false
    
  constructor(private saleOrderService:SaleOrderService, public router: Router,
    public routerOutlet: IonRouterOutlet,private route: ActivatedRoute
    ){}

    ngOnInit() {
      this.route.queryParams.subscribe(params => {
        const id = params['id'];
        console.log('ID categoría recibida:', id);
      });
    }

  // ngOnInit() {
  //   this.setSesion();
  // }

  ionViewDidEnter() {
    this.setSesion();
    this.getDrafts()
  }

  ngAfterViewInit(): void {
    console.log('ngAfterViewInit lifecycle');
    //this.setSesion();
    // throw new Error('Method not implemented.');
  }

  getDrafts(){
    this.saleOrderService.getDrafts(this.storedObject.id,this.storedObject.string).subscribe({
      next: (response: any) => {
        this.drafts=response.result;
        console.log('getDrafts ',this.drafts);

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


  //Common
  setSesion(){
    const storedObject = localStorage.getItem('myObjectKey');
    if (storedObject) {
      const myObject = JSON.parse(storedObject);
      console.log(myObject);
      this.storedObject=myObject;
      console.log('stored Object',this.storedObject)
    }
    if(this.storedObject.id>0,this.storedObject.string.length>0){
    }else{
      this.router.navigateByUrl('/login');
    }
  }

}

  // constructor(
  //   @Inject(DOCUMENT) private doc: Document,
  //   public confData: ConferenceData,
  //   public platform: Platform) {}

  //   async ngAfterViewInit() {
  //     console.log();
  //   }

//   async ngAfterViewInit() {
//     const appEl = this.doc.querySelector('ion-app');
//     let isDark = false;
//     let style = [];
//     if (appEl.classList.contains('ion-palette-dark')) {
//       style = darkStyle;
//     }

//     const googleMaps = await getGoogleMaps(
//       'YOUR_API_KEY_HERE'
//     );

//     let map;

//     this.confData.getMap().subscribe((mapData: any) => {
//       const mapEle = this.mapElement.nativeElement;

//       map = new googleMaps.Map(mapEle, {
//         center: mapData.find((d: any) => d.center),
//         zoom: 16,
//         styles: style
//       });

//       mapData.forEach((markerData: any) => {
//         const infoWindow = new googleMaps.InfoWindow({
//           content: `<h5>${markerData.name}</h5>`
//         });

//         const marker = new googleMaps.Marker({
//           position: markerData,
//           map,
//           title: markerData.name
//         });

//         marker.addListener('click', () => {
//           infoWindow.open(map, marker);
//         });
//       });

//       googleMaps.event.addListenerOnce(map, 'idle', () => {
//         mapEle.classList.add('show-map');
//       });
//     });

//     const observer = new MutationObserver((mutations) => {
//       mutations.forEach((mutation) => {
//         if (mutation.attributeName === 'class') {
//           const el = mutation.target as HTMLElement;
//           isDark = el.classList.contains('ion-palette-dark');
//           if (map && isDark) {
//             map.setOptions({styles: darkStyle});
//           } else if (map) {
//             map.setOptions({styles: []});
//           }
//         }
//       });
//     });
//     observer.observe(appEl, {
//       attributes: true
//     });
//   }
// }

// function getGoogleMaps(apiKey: string): Promise<any> {
//   const win = window as any;
//   const googleModule = win.google;
//   if (googleModule && googleModule.maps) {
//     return Promise.resolve(googleModule.maps);
//   }

//   return new Promise((resolve, reject) => {
//     const script = document.createElement('script');
//     script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&v=3.31`;
//     script.async = true;
//     script.defer = true;
//     document.body.appendChild(script);
//     script.onload = () => {
//       const googleModule2 = win.google;
//       if (googleModule2 && googleModule2.maps) {
//         resolve(googleModule2.maps);
//       } else {
//         reject('google maps not available');
//       }
//     };
//   });


