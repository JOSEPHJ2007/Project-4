import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';

@Component({
  imports: [Carousel],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
