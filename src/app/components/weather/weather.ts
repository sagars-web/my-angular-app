import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WeatherService, Weather } from '../../services/weather';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './weather.html'
})
export class WeatherComponent {

  weatherData$: Observable<Weather[]>;

  constructor(private weatherService: WeatherService) {
    this.weatherData$ = this.weatherService.getWeather();
  }

}