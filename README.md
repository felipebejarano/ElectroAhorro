# ElectroAhorro — Aplicación Web Full-Stack (EA3)

Proyecto web de eficiencia energética y cálculo de retorno de ahorro, organizado en dos bloques principales ejecutados localmente con Node.js (sin Docker):

* **`api/`**: Backend monolítico construido con **Node.js**, **Express** y **SQLite** (`node:sqlite`), estructurado en tres capas (`rutas/`, `servicios/` y `repositorios/`).
* **`front/`**: Frontend construido con **React** y **Next.js 16.4.6**, configurado con exportación estática (`output: "export"`).

---

## Requisitos Previos

* **Node.js** v22 o superior (probado en Node.js v26.13 y npm v11.20)
* **Git** instalado y configurado
* **Visual Studio Code** (opcionalmente con la extensión *REST Client* para ejecutar `api/pruebas.http`)

---

## Seguridad de Dependencias (`npm audit`)

* **Backend (`api/`):** Al ejecutar `npm audit`, el proyecto reporta **0 vulnerabilidades**.
* **Frontend (`front/`):** Al inicializar el proyecto con `next@16.4.3`, `npm audit` reportó una vulnerabilidad de severidad moderada correspondiente al rango `16.0.0 - 16.4.4`. Para mitigarla, se actualizó el paquete a la versión exacta parcheada **`16.4.6`** ejecutando:
  ```bash
  npm install next@16.4.6 --save-exact