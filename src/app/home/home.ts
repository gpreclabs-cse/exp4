import { Component } from '@angular/core';
import { Booking } from '../booking/booking';
import { Destination } from '../destination/destination';
import { Router } from 'express';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Booking,Destination,RouterLink,RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
