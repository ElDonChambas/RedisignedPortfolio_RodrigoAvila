import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-certificaciones',
  standalone: true,
  templateUrl: './certificaciones.html',
})
export class Certificaciones {
  readonly langService = inject(LanguageService);

  enlaceDrive = 'https://drive.google.com/drive/folders/TU_ENLACE_AQUI';
}