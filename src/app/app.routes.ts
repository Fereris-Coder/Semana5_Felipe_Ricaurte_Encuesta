import { Routes } from '@angular/router';
import { PreguntasComponent } from './preguntas/preguntas.component';

export const routes: Routes = [
  {
    path: '',
    component: PreguntasComponent,
    pathMatch: 'full'
  }
];
