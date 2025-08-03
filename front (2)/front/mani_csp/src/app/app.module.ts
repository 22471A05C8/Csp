import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';  // Import HttpClientModule

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';
import { BusinessesComponent } from './businesses/businesses.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';
import { LoginComponent } from './login/login.component';
import { SearchResultsComponent } from './search-results/search-results.component';
import { SettingsComponent } from './settings/settings.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { ImageSliderComponent } from './image-slider/image-slider.component';
import { RegisterComponent } from './register/register.component';
import { FertilizerComponent } from './fertilizer/fertilizer.component';
import { PesticideComponent } from './pesticide/pesticide.component';
import { OnionComponent } from './onion/onion.component';
import { TomatoComponent } from './tomato/tomato.component';
import { RiceComponent } from './rice/rice.component';
import { BananaComponent } from './banana/banana.component';
import { CabbageComponent } from './cabbage/cabbage.component';
import { CottonComponent } from './cotton/cotton.component';
import { GuavaComponent } from './guava/guava.component';
import { MangoComponent } from './mango/mango.component';
import { MirchiComponent } from './mirchi/mirchi.component';
import { PapayaComponent } from './papaya/papaya.component';
import { SugarcaneComponent } from './sugarcane/sugarcane.component';
import { TobaccoComponent } from './tobacco/tobacco.component';



@NgModule({
  declarations: [
   
    AppComponent,
    NavbarComponent,
    HomeComponent,
    BananaComponent,
    CabbageComponent,
    CottonComponent,
    GuavaComponent,
    MangoComponent,
    MirchiComponent,
    PapayaComponent,
    SugarcaneComponent,
    TobaccoComponent,
  
    
    OnionComponent,
    TomatoComponent,
    RiceComponent,
    BusinessesComponent,
    PesticideComponent,
    FertilizerComponent,
    ContactComponent,
    AboutComponent,
    LoginComponent,
    SearchResultsComponent,
    SettingsComponent,
    NotFoundComponent,
    ImageSliderComponent,
    RegisterComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule  // Include HttpClientModule here
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
