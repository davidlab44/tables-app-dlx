import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

import { ProductionPage } from './production';
import { ProductionPageRoutingModule } from './production-routing.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    ProductionPageRoutingModule,
    FormsModule
  ],
  declarations: [ProductionPage],
})
export class ProductionModule {}
