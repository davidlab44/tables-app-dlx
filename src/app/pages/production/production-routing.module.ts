import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProductionPage } from './production';
const routes: Routes = [
  {
    path: '',
    component: ProductionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductionPageRoutingModule {}
