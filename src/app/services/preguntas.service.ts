import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IPregunta } from '../interfaces/ipregunta';

@Injectable({
  providedIn: 'root'
})
export class PreguntasService {
  // Lista de 5 preguntas quemadas para la encuesta de personalización de objetos online
  private listaPreguntas: IPregunta[] = [
    {
      id: 1,
      enunciado: '¿Qué tipo de objeto te interesaría personalizar con mayor frecuencia en nuestra plataforma?',
      orden: 1,
      peso: 5,
      descripcion: 'Identifica las preferencias principales del catálogo de productos (por ejemplo: tazas, camisetas, termos, fundas de teléfono, etc.).'
    },
    {
      id: 2,
      enunciado: '¿Qué funcionalidad consideras indispensable en un editor de diseño interactivo en línea?',
      orden: 2,
      peso: 10,
      descripcion: 'Evalúa qué herramientas del software de edición prefiere el cliente (ej: subir fotos propias, agregar texto 3D, plantillas predefinidas o stickers).'
    },
    {
      id: 3,
      enunciado: '¿Qué factor influye más en tu decisión al comprar un producto personalizado en línea?',
      orden: 3,
      peso: 15,
      descripcion: 'Analiza los determinantes de compra del usuario (ej: calidad visual de impresión, rapidez del envío, precio económico o facilidad de uso de la web).'
    },
    {
      id: 4,
      enunciado: '¿Estarías dispuesto a pagar un costo adicional por recibir una vista previa virtual en 3D antes de la impresión física?',
      orden: 4,
      peso: 5,
      descripcion: 'Mide el interés y la sensibilidad al precio sobre tecnologías de previsualización avanzadas.'
    },
    {
      id: 5,
      enunciado: '¿Cómo calificarías tu experiencia previa utilizando sitios web de personalización de objetos?',
      orden: 5,
      peso: 10,
      descripcion: 'Establece la línea base de familiaridad y satisfacción técnica de la audiencia encuestada.'
    }
  ];

  constructor() { }

  // Retorna el listado de preguntas mockeadas
  todos(): Observable<IPregunta[]> {
    return of(this.listaPreguntas);
  }

  // Simula agregar una nueva pregunta de forma local
  agregar(pregunta: Omit<IPregunta, 'id'>): Observable<IPregunta> {
    const nueva: IPregunta = {
      ...pregunta,
      id: this.listaPreguntas.length > 0 ? Math.max(...this.listaPreguntas.map(p => p.id)) + 1 : 1
    };
    this.listaPreguntas.push(nueva);
    return of(nueva);
  }

  // Simula eliminar una pregunta localmente
  eliminar(id: number): Observable<boolean> {
    const index = this.listaPreguntas.findIndex(p => p.id === id);
    if (index !== -1) {
      this.listaPreguntas.splice(index, 1);
      return of(true);
    }
    return of(false);
  }

  // Simula actualizar una pregunta localmente
  actualizar(pregunta: IPregunta): Observable<IPregunta> {
    const index = this.listaPreguntas.findIndex(p => p.id === pregunta.id);
    if (index !== -1) {
      this.listaPreguntas[index] = pregunta;
    }
    return of(pregunta);
  }
}
