# DataHacks Insights - FrontEnd ⚽📊

> Propuesta de arquitectura de interfaz gráfica y conectividad para la plataforma **DataHacks Insights**, desarrollada para el programa de **Ingeniería en Ciencia de Datos**.

---

## 🚀 Tecnologías Implementadas

| Tecnología | Uso |
|---|---|
| **ReactJS 18** | Construcción de interfaz basada en componentes modulares y reutilizables |
| **Context API** | Gestión de estado global (`MatchContext`) compartido entre componentes |
| **React Hooks** | Ciclos de vida y estado local (`useState`, `useEffect`, `useContext`) |
| **Axios** | Peticiones HTTP asíncronas hacia los endpoints de la API REST |
| **React Router Dom v6** | Sistema de rutas y navegación de la Single Page Application (SPA) |
| **Vite** | Entorno de desarrollo ultrarrápido y bundler de producción |
| **Swagger (OpenAPI)** | Consumo seguro y documentado del backend REST |

---

## 📂 Estructura del Proyecto

```
datahacks-insights-frontend/
│
├── src/
│   ├── context/
│   │   └── MatchContext.jsx       ← Context API: estado global del partido activo
│   │
│   ├── components/
│   │   └── PlayerCard.jsx         ← Componente reutilizable (ReactJS)
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx          ← Hooks + Axios: métricas en tiempo real
│   │   └── PlayerStats.jsx        ← Estadísticas por partido con Context API
│   │
│   ├── App.jsx                    ← Enrutamiento principal (React Router)
│   ├── main.jsx                   ← Punto de entrada de la aplicación
│   └── index.css                  ← Estilos globales
│
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🔧 Instrucciones de Despliegue Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/juanestebanestrada/datahacks-insights-frontend.git
cd datahacks-insights-frontend

# 2. Instalar dependencias
npm install

# 3. Iniciar el entorno de desarrollo
npm run dev
```

La aplicación quedará disponible en `http://localhost:5173`.

---

## 🏗️ Arquitectura de Componentes

```
App (React Router + MatchProvider)
├── /           → Dashboard
│               ├── useContext(MatchContext)
│               ├── useEffect → axios.get('/metrics/players')
│               └── PlayerCard × N
└── /stats      → PlayerStats
                ├── useContext(MatchContext)
                └── useEffect → axios.get('/metrics/match/:id')
```

---

## 📡 Integración con el Backend (Swagger REST)

Las peticiones HTTP se realizan con **Axios** hacia los endpoints documentados en Swagger:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET`  | `/v1/metrics/players` | Lista de jugadores con métricas xG |
| `GET`  | `/v1/metrics/match/:id` | Estadísticas detalladas de un partido |

> **Nota:** Cuando el backend no está disponible, la aplicación muestra datos de muestra automáticamente para garantizar la visualización.

---

## 👤 Autor

**Juan Esteban Estrada**  
Ingeniería en Ciencia de Datos  
DataHacks Insights — 2026
