import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { BarPage } from './bar';
//import { ScheduleFilterPage } from '../schedule-filter/schedule-filter';
import { BarPageRoutingModule } from './bar-routing.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        BarPageRoutingModule
    ],
    declarations: [
        BarPage
    ]
})
export class BarModule { }
