import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HabilidadKey, LanguageService } from '../../services/language.service';

export interface HabilidadItem {
  key: HabilidadKey;
  tipo: 'texto' | 'icono' | 'imagen';
  valor: string;
  color: string;
}

@Component({
  selector: 'app-habilidades',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './habilidades.html',
})
export class Habilidades {
  readonly langService = inject(LanguageService);

  // Lista de habilidades fácil de modificar
  // "tipo" puede ser: 'texto', 'icono' o 'imagen'
  habilidades: HabilidadItem[] = [
    { key: 'angular', tipo: 'texto', valor: 'A', color: 'text-red-500' },
    { key: 'nodejs', tipo: 'texto', valor: 'JS', color: 'text-green-500' },
    { key: 'typescript', tipo: 'texto', valor: 'TS', color: 'text-blue-400' },
    { key: 'sql', tipo: 'icono', valor: 'sql', color: 'text-blue-300' },
    { key: 'python', tipo: 'texto', valor: '>_', color: 'text-yellow-500' },
    { key: 'liquid', tipo: 'icono', valor: 'liquid', color: 'text-cyan-400' },
    { key: 'html5', tipo: 'texto', valor: '5', color: 'text-orange-500' },
    { key: 'css3', tipo: 'texto', valor: '3', color: 'text-blue-500' },
    { key: 'ps', tipo: 'icono', valor: 'ps', color: 'text-blue-300' },
    { key: 'video', tipo: 'icono', valor: 'video', color: 'text-purple-500' },
    { key: 'ingles', tipo: 'icono', valor: 'globe', color: 'text-red-400' },

    // Ejemplo de cómo agregarías una imagen real en el futuro (descomentando esta línea):
    { key: 'shopify', tipo: 'imagen', valor: 'shopify-logo.png', color: '' },
  ];
}