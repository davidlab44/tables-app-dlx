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

@Component({
  selector: 'page-speaker-list',
  templateUrl: 'speaker-list.html',
  styleUrls: ['./speaker-list.scss'],
})
export class SpeakerListPage implements OnInit,ViewWillEnter,ViewDidEnter,ViewWillLeave {
  
  drafts: any[] = [];
  retrievedNumber:number=0;
  retrievedString:string='';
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
  patient:Patient={
    name: 'humberto pava',
    type: 1,
    dni: '22214554',
    bed: '18'
  }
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
  mix:Mix = {
    id: 0,
    name: '',
    description: '',
    create_uid: [0, ''],
    categ_id: [0, ''],
    default_code: false,
    list_price: 0,
    qty_available: 0,
    image_1920: false,
    presentacion: 0,
    via_de_administracion:0,
    vehicle: 0,
    volumen_final: 0,
    concentracion_mg: 0
  }
  mixVisibility:boolean=false;
  filteredMixes: Opportunity[] = [];
  elementosDelPedido: any[]= [];

  soy_hr:boolean = false;
  s:boolean = false;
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
  variantssss:number =0

  constructor(public confData: ConferenceData,
    private opportunityService: OpportunityService,
    private saleOrderService:SaleOrderService,
    public router: Router,
    public routerOutlet: IonRouterOutlet,
    public toastCtrl: ToastController,
    private mrpBomService:MrpBomService) {}

  setVolumenFinalMg(id:number,name:string){
    //this.line.volumenFinal[0]=id;
    //this.line.volumenFinal[1]=name;
    //this.line.volumenFinalName=name
    //this.line.volumenFinalId=id
    //voy por aqui seteando la orderLine/mix/mezcla
  }

  setVolumenFinalMl(ammount:number){
    //this.line.volumenFinal[0]=id;
    //this.line.volumenFinal[1]=name;
    //this.line.volumenFinalName=name
    //this.line.volumenFinalId=id
    //voy por aqui seteando la orderLine/mix/mezcla
  }

  createMrpBom(){
    //this.mrpBomService.createMrpBom
  }

  david(){
    console.log("paso ",this.variantssss++)
    // if(this.patient.name.length>2 && this.patient.bed.length>0 && this.patient.dni.length>0){
    //   this.isPatientFilled=true;
    // }else{
    //   alert('faltan datos importantes!')
    // }
  }
  
  filterProducts(event: KeyboardEvent){
    console.log('event value',(event.target as HTMLInputElement).value)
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


  results = [
    { "id": 38, "name": "SSN 0.9% x 25 mL" },
    { "id": 39, "name": "SSN 0.9% x 50 mL" },
    { "id": 40, "name": "SSN 0.9% x 100 mL" },
    { "id": 41, "name": "SSN 0.9% x 250 mL" },
    { "id": 42, "name": "SSN 0.9% x 500 mL" },
    { "id": 43, "name": "D.A.D 5% x 250 mL" },
    { "id": 44, "name": "D.A.D 5% x 500 mL" },
    { "id": 45, "name": "SSN 0.9% Jeringa Prellenada" },
    { "id": 46, "name": "Lactato de Ringer x 500mL" }
  ];

  typosDeIdentificaciones = [
    { "id": 1, "name": "Cedula de ciudadania" },
    { "id": 2, "name": "Tarjeta de identidad" },
    { "id": 3, "name": "Cedula de extranjeria" },
    { "id": 4, "name": "Pasaporte" },
    { "id": 5, "name": "Otro" },
  ];

  selectedValue: number | undefined;

  ngOnInit() {
    this.setSesion();



    //ojo 
    //consulta si hay draft almacenado en local Storage, si hay lo consultas y rellenas la UI del pedido copn eso   
    //si no hay, se consulta get remote getRemoteProducts() y demas
    
    console.log("login speaker-list.ts", localStorage.getItem('login'));
    console.log("email speaker-list.ts", localStorage.getItem('email'));
    console.log("name speaker-list.ts", localStorage.getItem('name'));
    this.getRemoteProducts();
  }

  getRemoteProducts(){
    this.opportunityService.getProductTypeConsumable(2,'LAfacil123-.-').subscribe(
      (response:any) => {
        console.log('productos consu response:', response);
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
    this.opportunityService.getWomRelatedToACategory(2,'LAfacil123-.-',10).subscribe(
      (response:any) => {
        console.log('vehiculos response:', response);
        this.vehiculos=response.result;
      },
      (error) => {
        console.error('vehiculos-error:', error);
      }
    );
  }

  getPresentaciones(){
    this.opportunityService.getWomRelatedToACategory(2,'LAfacil123-.-',8).subscribe(
      (response:any) => {
        console.log('presentacion response:', response);
        this.presentaciones=response.result;
      },
      (error) => {
        console.error('presentacion-error:', error);
      }
    );
  }

  getVias(){
    this.opportunityService.getWomRelatedToACategory(2,'LAfacil123-.-',7).subscribe(
      (response:any) => {
        console.log('vias response:', response);
        this.vias=response.result;
      },
      (error) => {
        console.error('vias-error:', error);
      }
    );
  }

  elementosModificados:Mix[]=[]

  agregarElementoAlPedido(){
    console.log("elementosdelpedido length", this.elementosDelPedido.length)
    this.elementosModificados = this.elementosDelPedido.filter(item => item.id == this.mix.id);
    console.log("elementosModificados length", this.elementosModificados.length)

    if(this.elementosModificados.length>0){
      this.elementosDelPedido=this.elementosDelPedido.filter(item => item.id !== this.mix.id);
    }
    this.elementosDelPedido.push(this.mix);
    console.log("lista de elementosDelPedido", this.elementosDelPedido)
    this.mix={
      id: 0,
      name: '',
      description: '',
      create_uid: [0, ''],
      categ_id: [0, ''],
      default_code: false,
      list_price: 0,
      qty_available: 0,
      image_1920: false,
      presentacion: 0,
      via_de_administracion:0,
      vehicle: 0,
      volumen_final: 0,
      concentracion_mg: 0
    }
  }

  agregarelementoalpedido2(mix:Mix){
    console.log("elemento para agregar al pedido es mixesDelPedido2", mix)
    this.mix=mix
    //this.elementosDelPedido.push(mix);
    //console.log("lista de mixesDelPedido", this.elementosDelPedido)
  }

  setPatient(){
    if(this.patient.name.length>2 && this.patient.dni.length>1){
      this.isPatientFilled =true;
    }else{
      alert('Faltan datos importantes')
    }
  }

  setTipoDoc(id:number){
    this.patient.type=id
  }

  product_tmpl_id=0;
  mrpBomLinesMadre:any=[];
  mrpBomLines:any=[];
  mrpBomline = {
    product_id: 0,
    product_uom_qty: 0,
    product_uom_id: 0,
  }
  
  editarEstaMezcla(mrpBomline){
    console.log('la mezcla a editar es: ',mrpBomline);
    this.mrpBomline=mrpBomline;
  }

  quitarEsteMixDelPedido(mrpBomline){
    this.elementosDelPedido = this.elementosDelPedido.filter(item => item.id !== mrpBomline.id);
  }

  //opciones = ['Opción 1', 'Opción 2', 'Opción 3'];

  // onItemSelected(event: Event): void {
  //   const selectElement = event.target as HTMLSelectElement;
  //   this.opcionSeleccionada = selectElement.value;
  //   console.log('Opción seleccionada:', this.opcionSeleccionada);
  // }


  opcionSeleccionada: any = null;

  onItemSelected(event: any,product_util_id:number): void {
    this.opcionSeleccionada = event.detail.value; // Obtener el objeto completo
    this.mrpBomline.product_id=product_util_id;
    this.mrpBomline.product_uom_qty=1;
    this.mrpBomline.product_uom_id=event.detail.value.id;
    this.mrpBomLines.push(0,0,this.mrpBomline);
    this.mrpBomLinesMadre.push(this.mrpBomLines);
    //console.log('Elemento seleccionado:', this.opcionSeleccionada);
    console.log('mrpBomLines:', this.mrpBomLines);
    console.log('mrpBomLinesMadre:', this.mrpBomLinesMadre);
  }


  agregarLineAlaMrpBom(product_util_id:number,product_uom_qty:number,product_uom_id:number){
    console.log('mrpBomLines ',this.mrpBomLines)
    //267 y 10
    //265 y 8 
    //const mrpBomline= { product_id=0; product_uom_qty=0; price_unit=0; }
    this.mrpBomline.product_id=product_util_id;
    this.mrpBomline.product_uom_qty=product_uom_qty;
    this.mrpBomline.product_uom_id=product_uom_id;
    this.mrpBomLines.push(0,0,this.mrpBomline)

    console.log('mrpBomLines ',this.mrpBomLines)
  }


  // singleMrpBomLine:any=[]

  // setOrdeLines(){
  //   this.orderLines = [];
  //   this.serviceSelectedList.forEach((item, index) => {
  //     console.log(`Índice: ${index}, Valor: ${item}`);
  //     let miniOportunity: any={
  //       "product_id": item.id,
  //       "product_uom_qty": 1,
  //       "price_unit": item.list_price
  //     }
  //     this.singleMrpBomLine.push(0,0,miniOportunity)
  //     this.orderLines.push(this.singleMrpBomLine)
  //     this.singleMrpBomLine=[];
  //   });
  // }



  crearMrpBom(){
    this.product_tmpl_id=39
    this.mrpBomService.createMrpBom(this.retrievedNumber,this.retrievedString,this.product_tmpl_id,this.mrpBomLinesMadre).subscribe({
      next: (response: any) => {
        //this.modelA = response.result;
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
  
  
  // setMixAtributes(mix:any){
  //   const id = mix.id;
  //   console.log('mix id',mix.id)
  //   // Remove the element with id 41
  //   this.elementosDelPedido = this.elementosDelPedido.filter(item => item.id !== id);
  //   this.elementosDelPedido.push(this.mix);

  //   this.mix = {
  //     id: 0,
  //     name: '',
  //     description: '',
  //     create_uid: [0, ''],
  //     categ_id: [0, ''],
  //     default_code: false,
  //     list_price: 0,
  //     qty_available: 0,
  //     image_1920: false,
  //     presentacion: 0,
  //     vehicle: 0,
  //     volumen_final: 0,
  //     concentracion_mg: 0
  //   }
  //   this.mixVisibility=false;
  // }


  // highlightThisOpportunity(opportunity:Opportunity){
  //   this.highlightedOpportunity =opportunity;
  //   console.log("prueba")
  // }





  //==================================== DATA
  volumenesFinales = [
    { "id": 1, "name": "mL" },
    { "id": 2, "name": "UI" }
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
  isValid: boolean = true;
  isMlValid: boolean = true;
  concentracionMg = {
    product_id: 0,
    product_uom_qty: 24,
    product_uom_id: 0,
  }

  concentracionMl = {
    product_id: 0,
    product_uom_qty: 19,
    product_uom_id: 0,
  }

  validateifConcentracionMgIsNumber(event: any) {
    const pattern = /^[0-9]*$/; // Solo números
    const inputChar = event.detail.value;
    // Validar si el valor coincide con el patrón
    this.isValid = pattern.test(inputChar);
    if (!this.isValid) {
      // Remover caracteres no válidos
      this.numero = inputChar.replace(/[^0-9]/g, '');
    }else{
      this.concentracionMg.product_uom_qty = Number(this.numero);
    }
  }

  validateifConcentracionMlIsNumber(event: any) {
    const pattern = /^[0-9]*$/; // Solo números
    const inputChar = event.detail.value;
    // Validar si el valor coincide con el patrón
    this.isMlValid = pattern.test(inputChar);
    if (!this.isMlValid) {
      // Remover caracteres no válidos
      this.numeroMl = inputChar.replace(/[^0-9]/g, '');
    }else{
      this.concentracionMl.product_uom_qty = Number(this.numeroMl);
    }
  }

  // numero2: string;
  // isValid2: boolean = true;
  // validateifVolumenFinalIsNumber(event: any) {
  //   const pattern = /^[0-9]*$/; // Solo números
  //   const inputChar = event.detail.value;
  //   // Validar si el valor coincide con el patrón
  //   this.isValid2 = pattern.test(inputChar);
  //   if (!this.isValid2) {
  //     // Remover caracteres no válidos
  //     this.numero2 = inputChar.replace(/[^0-9]/g, '');
  //   }else{
  //     this.mix.volumen_final = this.numero2
  //   }
  // }
  
  ionViewDidEnter() {
    this.setSesion();
    //this.retrieveAllData()
    //this.setIdDeLADraftQuotation()
    //this.retrieveMyResPartnerAsociado();
  }

  ngOnChanges(changes: any) {
    console.log('ngOnChanges: Cambios en las propiedades de entrada:', changes);
    alert('ngOnChanges: Cambios en las propiedades de entrada:');
  }

  draftInfo = {
    //categoria: '',
    servicioDomicilio: false,
    servicioInsitu: false,
    note: 'ahora mismo',
    observaciones: '',
    image_1920: ''
  };

  orderLines:any=[];

  enviarPedido(){
    this.saleOrderService.createQuotation(this.retrievedNumber,this.retrievedString,this.draftInfo,this.orderLines).subscribe({
      next: (response: any) => {
        //this.modelA = response.result;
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


  //common
  setSesion(){
    if(localStorage.getItem('storedNumber') && parseInt(localStorage.getItem('storedNumber'), 0)+0 >0 && localStorage.getItem('im_hr')){
      this.retrievedNumber = parseInt(localStorage.getItem('storedNumber'), 0);
      this.retrievedString = localStorage.getItem('storedString');
      this.login = localStorage.getItem('login');
      this.email = localStorage.getItem('email');
      this.name = localStorage.getItem('name');
      if(localStorage.getItem('im_hr')=='true'){
        this.im_hr = true;
      }else{
        this.im_hr = false;
      }
      if(localStorage.getItem('have_a_workspace') && localStorage.getItem('have_a_workspace')=='true'){
        this.have_a_workspace = true;
      }else{
        this.have_a_workspace = false;
      }
    }else{
      this.router.navigateByUrl('/login');
    }
  }

}
