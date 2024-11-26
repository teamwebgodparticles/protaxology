import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { TaxComponent } from './pages/services/tax/tax.component';
import { GstServicesComponent } from './pages/services/gst-services/gst-services.component';
import { SezServicesComponent } from './pages/services/sez-services/sez-services.component';
import { ContactComponent } from './pages/contact/contact.component';
import { CareersComponent } from './pages/careers/careers.component';
import { CareersFormComponent } from './pages/careers-form/careers-form.component';
import { TeamsComponent } from './pages/teams/teams.component';
import { BlogsComponent } from './blogs/blogs/blogs.component';
import { BlogDetailsComponent } from './blogs/blog-details/blog-details.component';


const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full'},
  { path: 'home', component: HomeComponent},
  { path: 'about', component: AboutComponent},
  { path: 'tax', component: TaxComponent},
  { path: 'gst-service', component: GstServicesComponent},
  { path: 'custom-sez-and-ftp-services', component: SezServicesComponent},
  { path: 'contact', component: ContactComponent},
  { path: 'careers', component: CareersComponent},
  { path: 'careers-form', component: CareersFormComponent},
  { path: 'team', component: TeamsComponent},
  { path: 'blogs', component: BlogsComponent},
  { path: 'blog/:id', component: BlogDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
