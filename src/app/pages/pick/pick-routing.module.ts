import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PickPage } from './pick';
const routes: Routes = [
  {
    path: '',
    component: PickPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PickPageRoutingModule {}
