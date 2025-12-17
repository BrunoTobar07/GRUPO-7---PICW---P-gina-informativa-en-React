# Proyecto React – Programación Integrativa de Componentes Web (PICW)

## Grupo 7:
- Bruno Tobar
- Patricia Lapuerta
- Samantha Novillo
- Katherine Vargas

## Descripción del proyecto
Este proyecto consiste en una aplicación web desarrollada con React y Vite que
demuestra el uso correcto de componentes funcionales, props y hooks (`useState`
y `useEffect`). La aplicación implementa un catálogo dinámico de cursos con
búsqueda, filtrado por categoría y manejo del estado de la interfaz, siguiendo
buenas prácticas de legibilidad, modularidad y organización del código.

## Lista de componentes
El proyecto está compuesto por los siguientes componentes funcionales de React:

- **App**
- **Header**
- **Hero**
- **FeatureCard**
- **Stats**
- **Footer**

## Uso de props y hooks por componente

### App
- **Hooks:** `useState`, `useEffect`
- **Props:** ninguno  
- **Descripción:** Gestiona el estado global de la aplicación (modo oscuro,
  búsqueda y filtrado por categoría), carga los datos desde un archivo JSON local
  y controla el renderizado dinámico del listado de cursos.

### Header
- **Hooks:** ninguno  
- **Props:** `darkMode`, `onToggleTheme`  
- **Descripción:** Muestra el encabezado de la aplicación y permite alternar entre
  modo claro y modo oscuro.

### Hero
- **Hooks:** `useState`  
- **Props:** ninguno  
- **Descripción:** Presenta la información introductoria del proyecto y controla
  la visualización de contenido adicional mediante estado local.

### FeatureCard
- **Hooks:** `useState`  
- **Props:** `title`, `description`, `category`, `level`, `duration`  
- **Descripción:** Representa cada curso de forma individual, mostrando sus
  características principales y permitiendo marcarlo como guardado mediante
  estado local.

### Stats
- **Hooks:** `useState`  
- **Props:** `total`  
- **Descripción:** Muestra estadísticas básicas de la aplicación, incluyendo el
  número de cursos visibles y un contador de interacción del usuario.

### Footer
- **Hooks:** ninguno  
- **Props:** ninguno  
- **Descripción:** Muestra información de cierre y enlaces externos del proyecto.

## Ejecución local del proyecto
Para ejecutar el proyecto en un entorno local, seguir los siguientes pasos:

```bash
npm install
npm run dev
