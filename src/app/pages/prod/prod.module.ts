import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

import { ProdPage } from './prod';
import { ProdPageRoutingModule } from './prod-routing.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    ProdPageRoutingModule,
    FormsModule
  ],
  declarations: [ProdPage],
})
export class ProdModule {}
