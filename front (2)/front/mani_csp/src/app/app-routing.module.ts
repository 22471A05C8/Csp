import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FertilizerComponent } from './fertilizer/fertilizer.component';
import { HomeComponent } from './home/home.component';
import { BusinessesComponent } from './businesses/businesses.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { OnionComponent } from './onion/onion.component';
import { TomatoComponent } from './tomato/tomato.component';
import { BananaComponent } from './banana/banana.component';
import { CabbageComponent } from './cabbage/cabbage.component';
import { CottonComponent } from './cotton/cotton.component';
import { GuavaComponent } from './guava/guava.component';
import { MangoComponent } from './mango/mango.component';
import { MirchiComponent } from './mirchi/mirchi.component';
import { PapayaComponent } from './papaya/papaya.component';
import { SugarcaneComponent } from './sugarcane/sugarcane.component';
import { TobaccoComponent } from './tobacco/tobacco.component';

import { PesticideComponent } from './pesticide/pesticide.component';
import { RiceComponent } from './rice/rice.component';


const routes: Routes = [
  
  { path: 'tobacco', component: TobaccoComponent},
  { path: 'sugarcane', component: SugarcaneComponent },
  { path: 'papaya', component: PapayaComponent },
  { path: 'mirchi', component: MirchiComponent },
  { path: 'mango', component: MangoComponent },
  { path: 'guava', component: GuavaComponent },
  { path: 'cotton', component: CottonComponent },
  { path: 'cabbage', component: CabbageComponent },
  { path: 'banana', component: BananaComponent },
  { path: 'login', component: LoginComponent },
  { path:'pesticide',component:PesticideComponent},
  { path: 'fertilizer',component:FertilizerComponent},
  { path: 'register', component: RegisterComponent },
  { path:'onion',component:OnionComponent},
  { path:'tomato',component:TomatoComponent},
  { path:'rice',component:RiceComponent}, 
  { path: 'businesses', component: BusinessesComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'about', component: AboutComponent },
  { path: 'home',component:HomeComponent},
  { path: '', component: HomeComponent, pathMatch: 'full' }, // Default route for home
  { path: '**', component: NotFoundComponent } // Wildcard route for 404 Not Found
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
