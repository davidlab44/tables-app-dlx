import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

import { PickPage } from './pick';
import { PickPageRoutingModule } from './pick-routing.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    PickPageRoutingModule,
    FormsModule
  ],
  declarations: [PickPage],
})
export class PickModule {}
