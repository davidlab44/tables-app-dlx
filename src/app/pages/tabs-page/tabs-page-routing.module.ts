import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs-page';
import { SchedulePage } from '../schedule/schedule';


const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'schedule',
        children: [
          {
            path: '',
            component: SchedulePage,
          },
          {
            path: 'session/:sessionId',
            loadChildren: () => import('../session-detail/session-detail.module').then(m => m.SessionDetailModule)
          }
        ]
      },
      {
        path: 'speakers',
        children: [
          {
            path: '',
            loadChildren: () => import('../speaker-list/speaker-list.module').then(m => m.SpeakerListModule)
          },
          {
            path: 'session/:sessionId',
            loadChildren: () => import('../session-detail/session-detail.module').then(m => m.SessionDetailModule)
          },
          {
            path: 'speaker-details/:speakerId',
            loadChildren: () => import('../speaker-detail/speaker-detail.module').then(m => m.SpeakerDetailModule)
          }
        ]
      },
      {
        path: 'map',
        children: [
          {
            path: '',
            loadChildren: () => import('../map/map.module').then(m => m.MapModule)
          }
        ]
      },
      {
        path: 'tags',
        children: [
          {
            path: '',
            loadChildren: () => import('../tags/tags.module').then(m => m.TagsModule)
          }
        ]
      },
      {
        path: 'pick',
        children: [
          {
            path: '',
            loadChildren: () => import('../pick/pick.module').then(m => m.PickModule)
          }
        ]
      },
      {
        path: 'prod',
        children: [
          {
            path: '',
            loadChildren: () => import('../prod/prod.module').then(m => m.ProdModule)
          }
        ]
      },
      {
        path: 'production',
        children: [
          {
            path: '',
            loadChildren: () => import('../production/production.module').then(m => m.ProductionModule)
          }
        ]
      },

      {
        path: 'kitchen',
        children: [
          {
            path: '',
            loadChildren: () => import('../kitchen/kitchen.module').then(m => m.KitchenModule)
          }
        ]
      },
      {
        path: 'bar',
        children: [
          {
            path: '',
            loadChildren: () => import('../bar/bar.module').then(m => m.BarModule)
          }
        ]
      },
      {
        path: 'about',
        children: [
          {
            path: '',
            loadChildren: () => import('../about/about.module').then(m => m.AboutModule)
          }
        ]
      },
      {
        path: '',
        redirectTo: '/app/tabs/schedule',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TabsPageRoutingModule { }

