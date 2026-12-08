import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CategoriaTrabajo,
  LanguageService,
  ProyectoId,
} from '../../services/language.service';

export interface ProyectoItem {
  id: ProyectoId;
  categoria: Exclude<CategoriaTrabajo, 'all'>;
  imagenes: string[];
  tecnologias: string[];
}

@Component({
  selector: 'app-trabajos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trabajos.html',
  styleUrl: './trabajos.css',
})
export class Trabajos {
  readonly langService = inject(LanguageService);

  categorias: CategoriaTrabajo[] = ['all', 'fullstack', 'ecommerce', 'apps', 'backend'];
  categoriaActiva: CategoriaTrabajo = 'all';

  proyectoSeleccionado: ProyectoItem | null = null;
  imagenActualIndex: number = 0;

  proyectos: ProyectoItem[] = [
    {
      id: 'palomo',
      categoria: 'ecommerce',
      imagenes: ['/Palomo1953/foto1.jpg', 'Palomo1953/foto2.jpg', 'Palomo1953/foto3.jpg'],
      tecnologias: ['Shopify', 'Liquid', 'JavaScript'],
    },
    {
      id: 'huellitas',
      categoria: 'apps',
      imagenes: ['assets/proyecto-huellitas.jpg'],
      tecnologias: ['Angular', 'Node.js', 'SQL'],
    },
    {
      id: 'chatbot',
      categoria: 'fullstack',
      imagenes: ['assets/proyecto-chatbot.jpg'],
      tecnologias: ['Node.js', 'TypeScript', 'NLP'],
    },
    {
      id: 'modulos',
      categoria: 'ecommerce',
      imagenes: ['assets/proyecto-modulos.jpg'],
      tecnologias: ['Liquid', 'CSS3', 'HTML5'],
    },
    {
      id: 'calcKROK',
      categoria: 'backend',
      imagenes: ['assets/proyecto-modulos.jpg'],
      tecnologias: ['Python', 'TKinter'],
    },
    {
      id: 'creemosvideojuegos',
      categoria: 'frontend',
      imagenes: ['assets/proyecto-modulos.jpg'],
      tecnologias: ['HTML', 'CSS'],
    },
  ];

  filtrarCategoria(categoria: CategoriaTrabajo) {
    this.categoriaActiva = categoria;
  }

  debeMostrarse(categoriaProyecto: Exclude<CategoriaTrabajo, 'all'>): boolean {
    return this.categoriaActiva === 'all' || this.categoriaActiva === categoriaProyecto;
  }

  abrirModal(proyecto: ProyectoItem) {
    this.proyectoSeleccionado = proyecto;
    this.imagenActualIndex = 0;
    document.body.style.overflow = 'hidden';
  }

  cerrarModal() {
    this.proyectoSeleccionado = null;
    document.body.style.overflow = 'auto';
  }

  siguienteImagen() {
    if (this.proyectoSeleccionado) {
      this.imagenActualIndex =
        (this.imagenActualIndex + 1) % this.proyectoSeleccionado.imagenes.length;
    }
  }

  anteriorImagen() {
    if (this.proyectoSeleccionado) {
      this.imagenActualIndex =
        (this.imagenActualIndex - 1 + this.proyectoSeleccionado.imagenes.length) %
        this.proyectoSeleccionado.imagenes.length;
    }
  }
}
