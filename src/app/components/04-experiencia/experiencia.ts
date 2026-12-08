import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExperienciaId, LanguageService } from '../../services/language.service';

export interface ExperienciaItem {
  id: ExperienciaId;
  isOpen: boolean;
}

@Component({
  selector: 'app-experiencia',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experiencia.html',
})
export class Experiencia {
  readonly langService = inject(LanguageService);

  // 1. Trabajos Remunerados
  trabajosRemunerados: ExperienciaItem[] = [
    { id: 'palomo', isOpen: false },
    { id: 'foundever', isOpen: false },
  ];

  // 2. Otras Experiencias
  otrasExperiencias: ExperienciaItem[] = [
    { id: 'seniorstar', isOpen: false },
    { id: 'voluntariado', isOpen: false },
  ];

  // 3. Formación Académica
  formacionAcademica: ExperienciaItem[] = [
    { id: 'ufg', isOpen: false },
    { id: 'superate', isOpen: false },
    { id: 'bachillerato', isOpen: false },
  ];

  // Función genérica para abrir/cerrar cualquier tarjeta
  toggleItem(item: ExperienciaItem) {
    item.isOpen = !item.isOpen;
  }
}