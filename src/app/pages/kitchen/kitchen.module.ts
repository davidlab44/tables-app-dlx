import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { KitchenPage } from './kitchen';
//import { ScheduleFilterPage } from '../schedule-filter/schedule-filter';
import { KitchenPageRoutingModule } from './kitchen-routing.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        KitchenPageRoutingModule
    ],
    declarations: [
        KitchenPage
    ]
})
export class KitchenModule { }
