# Proyecto de Encuesta (Semana 5 - Clase 2)

Este proyecto consiste en el desarrollo del frontend para una **Encuesta de un Servicio de Personalización de Objetos Online**. Fue construido utilizando **Angular 18** y está preparado para conectarse con un backend de **ASP.NET Core Web API**.

---

## 📋 Características del Proyecto (Rúbrica Evaluada)

1. **CRUD Completo de Preguntas**:
   - **Visualizar (Read)**: Tabla responsiva de Bootstrap que muestra las preguntas.
   - **Agregar (Create)**: Formulario reactivo para registrar nuevas preguntas con validaciones de longitud y obligatoriedad.
   - **Editar (Update)**: Permite modificar el enunciado, orden, peso y descripción de cualquier pregunta cargando sus datos en el formulario.
   - **Eliminar (Delete)**: Remueve elementos de la lista con confirmación previa.
2. **Sintaxis Angular Moderna**:
   - Uso de componentes autónomos (`standalone: true`).
   - Implementación de la nueva sintaxis de control de flujo de Angular (**`@if`**, **`@else`**, **`@for`** y **`let i = $index`**).
   - Inyección de dependencias moderna mediante `inject`.
3. **Persistencia e Interfaz de Datos**:
   - Tipado fuerte con la interfaz `IPregunta`.
   - Servicio inyectable `PreguntasService` con las 5 preguntas iniciales del servicio de personalización simuladas de forma interactiva en memoria.

---

## 🛠️ Instrucciones de Ejecución

### 1. Requisitos Previos
Asegúrate de tener instalado:
*   [Node.js](https://nodejs.org/) (versión 18 o superior).
*   [Angular CLI](https://angular.dev/tools/cli) de forma global (opcional, se puede correr con `npx`).

### 2. Instalación de Dependencias
Abre una terminal en esta carpeta (`proyecto_preguntas`) y ejecuta:
```bash
npm install
```

### 3. Iniciar el Servidor de Desarrollo
Para levantar la aplicación web de Angular localmente, ejecuta:
```bash
npx ng serve
```
Una vez iniciado, abre tu navegador en:
👉 **[http://localhost:4200/](http://localhost:4200/)**

---

## 🖥️ Conexión con el Backend (ASP.NET Core)

El backend en ASP.NET Core (`Encuesta_MVC`) ya está preparado con la política de seguridad **CORS** para recibir peticiones desde este puerto. 

Para habilitar la conexión a la base de datos real en un futuro:
1. Modifica la URL base en el archivo `src/app/services/preguntas.service.ts` sustituyendo las funciones simuladas por llamadas a `this.http.get` y `this.http.post`.
2. Habilita el envío de credenciales mediante el interceptor HTTP de cookies seguras.
