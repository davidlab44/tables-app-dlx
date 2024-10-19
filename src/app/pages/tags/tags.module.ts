import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

import { TagsPage } from './tags';
import { TagsPageRoutingModule } from './tags-routing.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    TagsPageRoutingModule,
    FormsModule
  ],
  declarations: [TagsPage],
})
export class TagsModule {}
