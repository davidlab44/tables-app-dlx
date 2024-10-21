import { Component, OnInit } from '@angular/core';

import { PopoverController, ViewDidEnter } from '@ionic/angular';

import { PopoverPage } from '../about-popover/about-popover';

@Component({
  selector: 'page-about',
  templateUrl: 'about.html',
  styleUrls: ['./about.scss'],
})
export class AboutPage implements OnInit,ViewDidEnter{


  constructor(){}

  ngOnInit(): void {
    console.log('entro');
    //throw new Error('Method not implemented.');
  }

  ionViewDidEnter() {
    this.setSesion();
    // console.log('ionViewDidEnter');
    // if(this.s == false){
    //   alert('fuera!')
    //   //this.router.navigateByUrl('/login');
    // }
  }

  // setSesion(){
  //   const objectToPrint = localStorage.getItem('objectToPrint');
  //   if (objectToPrint) {
  //     this.objectToPrint = JSON.parse(objectToPrint);
  //     console.log('objectToPrint: ',this.objectToPrint );
  //   }
  // }

  objectToPrint: {
    draft: {
      patient_name:''
    },
    mrpBom:{
      product_tmpl_id:[0,'']
    },
    objectToPrintMrpBomLines:[
      {id:'',product_tmpl_id:0}
    ],
    temperaturaCaliente:'',
    temperaturaFria:'',
    observaciones:''
  } | null = null;

  setSesion() {
    const objectToPrint = localStorage.getItem('objectToPrint');
    if (objectToPrint) {
      try {
        this.objectToPrint = JSON.parse(objectToPrint);
        console.log('objectToPrint: ', this.objectToPrint);

      } catch (error) {
        console.error('Error parsing objectToPrint:', error);
        //this.objectToPrint = ; // Set to an empty object if parsing fails
      }
    } else {
      //this.objectToPrint = {}; // Initialize as empty if not found
    }
  }

  formatCurrentDate(): string {
    const now = new Date();
    // Create a formatter for a human-friendly date and time
    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };

    const formatter = new Intl.DateTimeFormat('es-CO', options);
    return formatter.format(now);
  }

  formatCurrentTime(): string {
    const now = new Date();
    // Create a formatter for a human-friendly date and time
    const options: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true, // Use 12-hour format
    };

    const formatter = new Intl.DateTimeFormat('es-CO', options);
    return formatter.format(now);
  }


  formatLote(): string {
    const now = new Date();
    
    const year = now.getFullYear().toString().slice(-2);
    const month = (now.getMonth() + 1).toString().padStart(2, '0'); // Months are zero-based
    const day = now.getDate().toString().padStart(2, '0');
    const hour = now.getHours().toString().padStart(2, '0');
    const minute = now.getMinutes().toString().padStart(2, '0');
  
    return `${year}${month}${day}${hour}${minute}`;
  }


  // formatLote(): string {
  //   const now = new Date();
  //   // Create a formatter for a human-friendly date and time
  //   const options: Intl.DateTimeFormatOptions = {
  //     year: 'numeric',
  //     month: 'long',
  //     day: 'numeric',
  //     hour: '2-digit',
  //     minute: '2-digit',
  //     hour12: false, // Use 12-hour format
  //   };
  //   return options.toString();
  // }
  

  // getProduct(){
    
  //   // this..updateMrpBom(this.storedObject.id,this.storedObject.string,this.objectToPrint.mrpBom.id,this.selectedProductCantidad,arrayIdsLineasQueSeVanAModificar,this.mrpBomLinesMadre).subscribe({
  //   //   next: (response: any) => {
  //   //     //registrar detalleDraft
  //   //     this.addSaleOrderLine()
  //   //     console.log('peticion, createMrpBom response: ',response.result);
  //   //     //this.modelA = response.result;
  //   //   },
  //   //   error: (error: any) => {
  //   //     //alert('Error: ' + error);
  //   //     console.log('Error: ' + error);
  //   //   },
  //   //   complete: () => {
  //   //     //console.log('createMrpBom complete');
  //   //     //this.agregarProductoAlaDraft(this.product_tmpl_id)
  //   //   }
  //   // product_tmpl_id
  // }
  
  
  // location = 'madison';
  // conferenceDate = '2047-05-17';

  // selectOptions = {
  //   header: 'Select a Location'
  // };

  // constructor(public popoverCtrl: PopoverController) { }

  // async presentPopover(event: Event) {
  //   const popover = await this.popoverCtrl.create({
  //     component: PopoverPage,
  //     event
  //   });
  //   await popover.present();
  // }
}
