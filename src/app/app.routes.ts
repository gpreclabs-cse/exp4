import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Booking } from './booking/booking';
import { Destination } from './destination/destination';

export const routes: Routes = [
    {path: '', component:Home},
    {path:'booking',component:Booking},
    {path:'destination',component:Destination}
];
