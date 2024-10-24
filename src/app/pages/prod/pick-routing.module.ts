import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProdPage } from './prod';
const routes: Routes = [
  {
    path: '',
    component: ProdPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProdPageRoutingModule {}
