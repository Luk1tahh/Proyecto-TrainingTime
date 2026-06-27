# 🏋️‍♂️ Training Time - PWA para Personal Trainers y Alumnos

¡Bienvenido a **Training Time**! Una solución Web-App / Aplicación Web Progresiva (PWA) diseñada para centralizar y optimizar la gestión de entrenadores personales (*coaches*) y el seguimiento de sus alumnos. Este proyecto nace para resolver la informalidad de canales tradicionales como el desorden en WhatsApp, planillas de Excel aisladas o anotadores en papel.

---

## 🚀 Características Principales

El sistema implementa una arquitectura con **Login Diferenciado** según dos perfiles base:

### 👨‍🏫 Panel del Profesor (Coach)
* **Gestión de Alumnos:** CRUD completo (Crear, Leer, Actualizar, Borrar) de clientes vinculados, incluyendo su información personal, días asignados y edición de rutinas.
* **Calendario & Disponibilidad:** Configuración descentralizada de bloques horarios de trabajo y visualización clara de la agenda diaria/semanal.
* **Monitoreo de Progreso:** Acceso al historial y métricas de consistencia de cada alumno.

### 🏃‍♂️ Panel del Alumno (Cliente)
* **Módulo de Rutinas Interactivo:** Interfaz optimizada 100% para smartphones (Mobile-Friendly) que incluye checkboxes para que el alumno marque la rutina del día como "Completada" desde el gimnasio.
* **Agenda Autónoma:** Reserva independiente de turnos dentro de los rangos horarios definidos por su profesor.
* **Soporte Multi-profe:** Permite visualizar diferentes coaches si el alumno realiza más de una actividad física.

---

## 🛠️ Stack Tecnológico

Este proyecto fue construido utilizando herramientas modernas del ecosistema JavaScript que priorizan el rendimiento y la facilidad de uso móvil:

* **Frontend:** [React](https://react.dev/) + [Vite](https://vite.dev/) (para un entorno de desarrollo rápido y empaquetado optimizado).
* **Estilos & UI:** [Tailwind CSS](https://tailwindcss.com/) (para maquetación adaptable y ágil) + [Lucide React](https://lucide.dev/) (iconografía de pesas, calendarios y checkboxes).
* **Enrutamiento:** [React Router](https://reactrouter.com/) (navegación fluida tipo app nativa sin recargar la web).
* **Backend & Persistencia:** [Firebase](https://firebase.google.com/)
  * **Firebase Authentication:** Gestión e inicio de sesión seguro de usuarios.
  * **Cloud Firestore:** Base de datos NoSQL para el almacenamiento de usuarios, relaciones, rutinas y turnos de calendario.

### 📱 Capacidades de PWA (Progressive Web App)
Gracias a la incorporación del plugin de Vite para PWA, la plataforma cuenta con:
1. Invitación de instalación en la pantalla de inicio del celular.
2. Modo pantalla completa (ocultando la URL del navegador).
3. Configuración de caché a través de un *Service Worker* y un archivo `manifest.json` para garantizar el acceso a las rutinas incluso en zonas de baja señal o sótanos del gimnasio.

---

## 📐 Estructura de la Base de Datos (Firestore)

La información se modela de manera descentralizada a través de las siguientes colecciones:

* `Usuarios`: `ID_Usuario`, `Nombre`, `Email`, `Rol ("profe" | "alumno")`
* `Relaciones`: `ID_Relacion`, `ID_Profe`, `ID_Alumno` (Permite multiplicidad de profesores)
* `Rutinas`: `ID_Rutina`, `ID_Alumno`, `ID_Profe`, `Dia_Semana`, `Ejercicios (Array de objetos)`
* `Turnos_Calendario`: `ID_Turno`, `ID_Profe`, `ID_Alumno`, `Fecha`, `Hora`, `Estado`

---

## 🎯 Plan de Desarrollo (Estrategia MVP)

El proyecto está planificado para implementarse de forma incremental en 3 etapas:
- [ ] **Fase 1 (Core MVP - Actual):** Autenticación de roles, CRUD básico de alumnos por parte del profesor y lectura simple de rutinas por el alumno.
- [ ] **Fase 2 (Interacción):** Calendario de disponibilidad horaria y checkboxes interactivos para completar rutinas.
- [ ] **Fase 3 (Métricas avanzadas):** Gráficos visuales de progreso corporal/asistencia e interfaz pulida a nivel premium.

---

## 📦 Instalación y Configuración Local

Si querés clonar este repositorio y ejecutarlo en tu máquina:

1. **Cloná el repositorio:**
   ```bash
   git clone [https://github.com/Luk1tahh/Proyecto-TrainingTime.git](https://github.com/Luk1tahh/Proyecto-TrainingTime.git)
   cd Proyecto-TrainingTime