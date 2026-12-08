import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css',
})
export class Servicios {
  readonly langService = inject(LanguageService);

  serviciosList = [
    { isOpen: false },
    { isOpen: false },
    { isOpen: false },
    { isOpen: false },
  ];

  toggleService(index: number) {
    this.serviciosList[index].isOpen = !this.serviciosList[index].isOpen;
  }

}
