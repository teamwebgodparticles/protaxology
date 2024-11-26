import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; 
import { CarouselModule } from 'ngx-owl-carousel-o';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule, Routes } from '@angular/router';



import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { TaxComponent } from './pages/services/tax/tax.component';
import { BreadcumComponent } from './widget/breadcum/breadcum.component';
import { GstServicesComponent } from './pages/services/gst-services/gst-services.component';
import { SezServicesComponent } from './pages/services/sez-services/sez-services.component';
import { ContactComponent } from './pages/contact/contact.component';
import { CareersComponent } from './pages/careers/careers.component';
import { CareersFormComponent } from './pages/careers-form/careers-form.component';
import { TeamsComponent } from './pages/teams/teams.component';
import { BlogsComponent } from './blogs/blogs/blogs.component';
import { BlogDetailsComponent } from './blogs/blog-details/blog-details.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    AboutComponent,
    TaxComponent,
    BreadcumComponent,
    GstServicesComponent,
    SezServicesComponent,
    ContactComponent,
    CareersComponent,
    CareersFormComponent,
    TeamsComponent,
    BlogsComponent,
    BlogDetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    CarouselModule,
    BrowserAnimationsModule,
    RouterModule  

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
