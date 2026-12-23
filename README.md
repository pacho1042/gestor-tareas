
# 📋 Gestor de Tareas — Aplicación Web

Aplicación web desarrollada para la gestión y organización de tareas, con autenticación de usuarios mediante Firebase Authentication, integración con AWS SES para el envío de correos electrónicos y despliegue en Vercel.

El proyecto implementa una arquitectura que separa el frontend de los servicios backend, permitiendo gestionar las funcionalidades de la aplicación y realizar operaciones de forma segura mediante funciones Serverless.

> 🚀 **Aplicación desplegada:** [https://gestor-tareas-ten-gold.vercel.app/](https://gestor-tareas-ten-gold.vercel.app/)
>
> 🐙 **Repositorio GitHub:** https://github.com/pacho1042/gestor-tareas

---

## 1. 📋 Descripción del proyecto

**Gestor de Tareas** es una aplicación web cuyo propósito es facilitar la organización y administración de actividades mediante una interfaz gráfica intuitiva.

La aplicación integra servicios de autenticación y servicios externos para permitir el acceso de usuarios y el envío de resúmenes por correo electrónico.

El proyecto tiene carácter académico y permite aplicar conocimientos de desarrollo frontend, backend, integración de servicios en la nube, autenticación, despliegue y pruebas de software.

### Funcionalidades principales

- 🔐 Autenticación de usuarios mediante Firebase Authentication.
- 🔑 Inicio de sesión con cuenta de Google.
- 📋 Gestión y organización de tareas.
- ☁️ Integración con servicios de Firebase.
- 📧 Envío de resúmenes por correo electrónico mediante Amazon SES.
- ⚙️ Procesamiento de solicitudes mediante funciones Serverless.
- 🌐 Despliegue de la aplicación en Vercel.

---

## 2. 🛠️ Tecnologías utilizadas

| Tecnología | Descripción |
|---|---|
| ⚛️ React 19 | Desarrollo de interfaces de usuario mediante componentes. |
| 📘 TypeScript | Tipado estático y organización del código. |
| ⚡ Vite 8 | Herramienta de desarrollo y compilación del frontend. |
| 🎨 CSS | Estilos y presentación visual de la aplicación. |
| 🔥 Firebase | Servicios de autenticación y conexión con Firebase. |
| 🔐 Firebase Admin | Administración y validación de operaciones desde el backend. |
| ☁️ Amazon AWS SES | Servicio de envío de correos electrónicos. |
| 📦 AWS SDK | Comunicación con Amazon SES mediante código. |
| 🚀 Vercel | Despliegue de la aplicación y ejecución de funciones Serverless. |
| 🧪 Vitest | Ejecución de pruebas automatizadas. |
| 🧩 Testing Library | Pruebas de componentes e interacción de usuario. |
| 🐙 Git y GitHub | Control de versiones y alojamiento del código fuente. |

---

## 3. 📂 Estructura del proyecto

El proyecto contiene la siguiente organización general:

```text
gestor-tareas/
│
├── api/
│   └── Funciones API para operaciones del backend
│
├── functions/
│   └── Funciones auxiliares del proyecto
│
├── public/
│   └── Recursos públicos de la aplicación
│
├── src/
│   └── Código fuente del frontend
│       ├── Componentes
│       ├── Vistas
│       ├── Servicios
│       └── Configuraciones
│
├── tests/
│   └── Pruebas automatizadas
│
├── .env
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── vercel.json
```

### 📍 Descripción de módulos principales

- **`src/`**: contiene el código fuente de la interfaz y la lógica del frontend.
- **`api/`**: contiene los endpoints que se ejecutan en el backend de Vercel.
- **`functions/`**: contiene funciones auxiliares del proyecto.
- **`public/`**: almacena recursos estáticos.
- **`tests/`**: contiene las pruebas automatizadas.
- **`.env`**: almacena las variables de entorno locales. Nunca debe publicarse en GitHub.
- **`.env.example`**: proporciona una plantilla de las variables requeridas.
- **`vercel.json`**: contiene las reglas de configuración y enrutamiento para Vercel.
- **`package.json`**: define las dependencias y los comandos disponibles.

---

## 4. 📋 Requisitos previos

Para instalar y ejecutar el proyecto se requiere:

1. 🟢 **Node.js:** versión compatible con las dependencias del proyecto.
2. 📦 **npm:** administrador de paquetes de Node.js.
3. 🐙 **Git:** para clonar y administrar el repositorio.
4. 🔥 **Firebase:** proyecto configurado para autenticación.
5. ☁️ **AWS:** cuenta con Amazon SES habilitado.
6. 🚀 **Vercel:** cuenta para ejecutar las funciones API localmente y desplegar la aplicación.
7. 💻 **Visual Studio Code:** editor de código recomendado.

---

## 5. 🚀 Instalación y ejecución local

### Paso 1. Clonar el repositorio

Abrir una terminal y ejecutar:

```bash
git clone https://github.com/pacho1042/gestor-tareas.git
```

Ingresar a la carpeta:

```bash
cd gestor-tareas
```

### Paso 2. Instalar las dependencias

Ejecutar:

```bash
npm install
```

Este comando instala las dependencias definidas en `package.json`.

### Paso 3. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto.

Tomar como referencia el archivo `.env.example`.

#### 🔥 Configuración Firebase (Frontend)

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

#### 🔐 Configuración Firebase Admin (Backend)

```env
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_CLIENT_EMAIL=tu_service_account_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

#### 📧 Configuración Amazon SES

```env
SES_ACCESS_KEY_ID=tu_access_key_id
SES_SECRET_ACCESS_KEY=tu_secret_access_key
SES_REGION=us-east-2
SES_FROM_EMAIL=tu_correo_verificado@ejemplo.com
```

**Importante:** Los valores anteriores son ejemplos. Deben reemplazarse por las credenciales correspondientes a cada servicio.

### 🔒 Consideraciones de seguridad

- No publicar el archivo `.env` en GitHub.
- No compartir las credenciales de IAM.
- No utilizar el prefijo `VITE_` para claves privadas.
- Las credenciales de AWS SES deben permanecer exclusivamente en el backend.
- El usuario IAM debe contar con permisos para las operaciones de envío de correo requeridas.
- El archivo `.env.example` debe contener valores ilustrativos y nunca secretos reales.

### Paso 4. Ejecutar el proyecto localmente

Para iniciar el servidor de desarrollo del frontend:

```bash
npm run dev
```

Vite mostrará una dirección local, normalmente:

```text
http://localhost:5173
```

### Paso 5. Ejecutar frontend y backend localmente

Para probar también las funciones API de Vercel se recomienda instalar su CLI:

```bash
npm install -g vercel
```

Iniciar sesión:

```bash
vercel login
```

Ejecutar desde la raíz del proyecto:

```bash
vercel dev
```

Esto permite probar localmente las rutas API y las funciones Serverless.

**Nota:** `npm run dev` inicia Vite. Para probar los endpoints del backend, se debe utilizar `vercel dev`.

---

## 6. 🔥 Configuración de Firebase

Firebase se utiliza para gestionar la autenticación de los usuarios.

### Configuración de autenticación con Google

1. Ingresar a [Firebase Console](https://console.firebase.google.com/).
2. Seleccionar el proyecto correspondiente.
3. Entrar a Authentication.
4. Seleccionar Sign-in method.
5. Habilitar el proveedor Google.
6. Configurar los dominios autorizados.

### Dominios autorizados

Se deben registrar los dominios desde los cuales se permitirá iniciar sesión.

Ejemplo:

```text
localhost
gestor-tareas-ten-gold.vercel.app
```

El dominio de producción debe corresponder al dominio real asignado por Vercel.

---

## 7. 📧 Configuración de Amazon AWS SES

Amazon Simple Email Service (SES) permite enviar correos electrónicos desde las funciones backend de la aplicación.

### Configuración del servicio

1. Ingresar a [AWS Console](https://console.aws.amazon.com/).
2. Abrir Amazon SES.
3. Seleccionar la región configurada en las variables de entorno.
4. Crear y verificar una identidad de correo electrónico.
5. Crear un usuario IAM con permisos de envío.
6. Obtener las credenciales de acceso.
7. Configurar las variables de entorno en Vercel.

### Variables necesarias

| Variable | Descripción |
|---|---|
| `SES_ACCESS_KEY_ID` | Identificador de acceso IAM. |
| `SES_SECRET_ACCESS_KEY` | Clave secreta IAM. |
| `SES_REGION` | Región de AWS SES. |
| `SES_FROM_EMAIL` | Dirección de correo remitente verificada. |

---

## 8. 🧪 Ejecución de pruebas

El proyecto utiliza Vitest para ejecutar pruebas automatizadas.

### Ejecutar todas las pruebas

```bash
npm run test
```

### Ejecutar las pruebas una sola vez

```bash
npm run test:run
```

### Ejecutar la compilación de producción

```bash
npm run build
```

Las pruebas permiten verificar el comportamiento de los componentes y la lógica implementada sin depender necesariamente de servicios externos reales.

---

## 9. 📩 Evidencias de pruebas del envío de correo electrónico

En esta sección se documentan las pruebas realizadas para comprobar el funcionamiento de la integración entre Gestor de Tareas, Vercel y Amazon SES.

### 📸 Prueba 1. Envío del correo desde la aplicación

**Objetivo:** Evidenciar el proceso de envío de un correo electrónico desde la interfaz de Gestor de Tareas.

**Procedimiento:**

1. Ingresar a la aplicación desplegada.
2. Iniciar sesión con un usuario autorizado.
3. Acceder a la funcionalidad de envío del resumen.
4. Ejecutar el envío del correo.
5. Verificar el mensaje o resultado presentado por la aplicación.

**Evidencia:**

> 📷  CAPTURA DEL ENVÍO DESDE EL APLICATIVO.
![alt text]https://photos.app.goo.gl/tW2h5DZ9cA5oHXNR6

### 📸 Prueba 2. Recepción del correo electrónico

**Objetivo:** Evidenciar la recepción efectiva del correo enviado desde Gestor de Tareas mediante Amazon SES.

**Procedimiento:**

1. Ejecutar el envío desde la aplicación.
2. Ingresar a la bandeja de entrada del correo destinatario.
3. Buscar el mensaje recibido.
4. Abrir el correo electrónico.
5. Verificar el remitente, asunto y contenido del mensaje.

**Evidencia:**

> 📷CAPTURA DEL CORREO RECIBIDO EN LA BANDEJA DE ENTRADA.
![alt text]https://photos.app.goo.gl/UupFj7qoK4tGW9fA8

---

## 10. 🤖 Registro del uso de Inteligencia Artificial en el desarrollo

Durante el desarrollo de Gestor de Tareas se utilizó inteligencia artificial como herramienta de apoyo para la planificación, programación, integración de servicios, diagnóstico de errores y documentación.

A continuación, se presentan nueve prompts representativos del trabajo realizado.

### 📄 Prompt 1. Crear la arquitectura del proyecto

- **Contexto:** Se requiere desarrollar una aplicación web para gestionar tareas.
- **Objetivo:** Definir la arquitectura inicial del proyecto.
- **Instrucciones:** Proponer una estructura basada en React, TypeScript y Vite, separando componentes, vistas, servicios y lógica de negocio.
- **Resultado:** Organización inicial del proyecto y definición de tecnologías.

### 📄 Prompt 2. Desarrollar la aplicación con React y TypeScript

- **Contexto:** Se necesita implementar una aplicación de gestión de tareas.
- **Objetivo:** Construir la interfaz y su lógica.
- **Instrucciones:** Utilizar React y TypeScript, implementar componentes reutilizables y mantener una estructura modular.
- **Resultado:** Desarrollo de la interfaz principal y organización del código frontend.

### 📄 Prompt 3. Implementar autenticación con Firebase

- **Contexto:** La aplicación necesita controlar el acceso de los usuarios.
- **Objetivo:** Integrar Firebase Authentication.
- **Instrucciones:** Configurar Firebase y desarrollar el flujo de autenticación mediante correo electrónico y Google.
- **Resultado:** Integración del inicio de sesión con Firebase.

### 📄 Prompt 4. Implementar autenticación con Google

- **Contexto:** Se requiere permitir que los usuarios ingresen utilizando su cuenta de Google.
- **Objetivo:** Implementar el proveedor Google en Firebase Authentication.
- **Instrucciones:** Configurar el proveedor, gestionar el proceso de autenticación y controlar los estados de inicio de sesión.
- **Resultado:** Inicio de sesión mediante Google.

### 📄 Prompt 5. Integrar Firebase Admin en el backend

- **Contexto:** El backend necesita realizar operaciones administrativas y validar la información de autenticación.
- **Objetivo:** Configurar Firebase Admin de forma segura.
- **Instrucciones:** Utilizar las credenciales de una cuenta de servicio mediante variables de entorno y evitar exponer información privada en el frontend.
- **Resultado:** Integración del servicio administrativo de Firebase en el backend.

### 📄 Prompt 6. Integrar AWS SES para enviar correos

- **Contexto:** La aplicación necesita enviar resúmenes mediante correo electrónico.
- **Objetivo:** Implementar el servicio de envío de correos con Amazon SES.
- **Instrucciones:** Utilizar AWS SDK, configurar las credenciales IAM, la región y el correo remitente mediante variables de entorno. Crear un endpoint backend para procesar las solicitudes de envío.
- **Resultado:** Integración de Amazon SES con la aplicación.

### 📄 Prompt 7. Configurar el despliegue en Vercel

- **Contexto:** La aplicación funciona localmente y necesita estar disponible en Internet.
- **Objetivo:** Publicar el proyecto en Vercel utilizando GitHub.
- **Instrucciones:** Importar el repositorio, configurar Vite, establecer los comandos de compilación, definir las variables de entorno y desplegar la aplicación.
- **Resultado:** Aplicación publicada en Vercel.

### 📄 Prompt 8. Diagnosticar errores de autenticación y envío de correos

- **Contexto:** Después del despliegue se presentan errores en la autenticación y en el envío de correos.
- **Objetivo:** Identificar y corregir los problemas de producción.
- **Instrucciones:** Revisar Firebase Authorized Domains, analizar los registros de Vercel, verificar las credenciales IAM, comprobar la región de SES y revisar las identidades verificadas.
- **Resultado:** Diagnóstico y corrección de problemas de configuración en producción.

### 📄 Prompt 9. Resolver incompatibilidad entre dependencias Node.js

- **Contexto:** Vercel presenta el error `ERR_REQUIRE_ESM` al ejecutar una función del backend debido a la relación entre `jwks-rsa` y `jose`.
- **Objetivo:** Corregir la incompatibilidad entre módulos CommonJS y ES Modules.
- **Instrucciones:** Analizar el árbol de dependencias mediante `npm ls jwks-rsa jose`, evaluar las versiones y configurar una resolución compatible mediante `overrides`.
- **Resultado:** Ajuste de dependencias y comprobación de la compilación mediante `npm run build`.

---

## 11. 🌐 Despliegue de la aplicación en Vercel

La aplicación se encuentra desplegada mediante Vercel, conectado al repositorio de GitHub.

### Paso 1. Importar el repositorio

1. Iniciar sesión en [Vercel](https://vercel.com/).
2. Seleccionar Add New Project.
3. Importar el repositorio `pacho1042/gestor-tareas`.

### Paso 2. Configurar el proyecto

| Campo | Valor |
|---|---|
| Framework Preset | Vite |
| Root Directory | `./` |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### Paso 3. Configurar variables de entorno

En Vercel ingresar a:

**Settings → Environment Variables**

Agregar las variables de Firebase y AWS SES descritas anteriormente.

Configurar los entornos correspondientes:

- Production
- Preview
- Development

Las variables privadas deben permanecer exclusivamente en el entorno backend.

### Paso 4. Ejecutar el despliegue

Seleccionar Deploy y esperar a que Vercel termine la compilación.

Cuando el despliegue finalice, el estado debe aparecer como `Ready`.

### Paso 5. Verificar la aplicación

Comprobar:

1. Que la aplicación cargue correctamente.
2. Que funcione la autenticación con Google.
3. Que se pueda acceder a las funcionalidades de gestión de tareas.
4. Que las funciones API respondan correctamente.
5. Que el envío de correos funcione.
6. Que los registros de Vercel no presenten errores.

### 🌐 URL pública

[https://gestor-tareas-ten-gold.vercel.app/](https://gestor-tareas-ten-gold.vercel.app/)

---

## 12. 🛡️ Consideraciones de seguridad y mantenimiento

- 🔒 Mantener las credenciales de Firebase Admin en variables privadas del backend.
- 🔑 No publicar las credenciales de acceso IAM en GitHub.
- 📧 Verificar las identidades de correo utilizadas por Amazon SES.
- 🌎 Mantener la región de SES consistente entre AWS y las variables de entorno.
- 🧪 Ejecutar las pruebas antes de realizar nuevos despliegues.
- ⚙️ Revisar los Runtime Logs de Vercel cuando se presenten errores.
- 🔄 Mantener actualizadas las dependencias del proyecto.
- 🚫 No registrar contraseñas, tokens ni claves secretas en los logs.
- 📄 Mantener actualizado el archivo README cuando se agreguen nuevas funcionalidades.

---

## 13. 🐙 Repositorio GitHub y control de versiones

El código fuente de Gestor de Tareas está alojado en GitHub.

**Repositorio:**

https://github.com/pacho1042/gestor-tareas

### Clonar el proyecto

```bash
git clone https://github.com/pacho1042/gestor-tareas.git
cd gestor-tareas
npm install
```

Vercel detectará los nuevos cambios de la rama principal y podrá iniciar automáticamente un nuevo despliegue.

**Importante:** Antes de subir cambios, verificar que `.env` esté excluido del repositorio mediante `.gitignore`.

---

## 13. 🎓 Conclusión

El desarrollo de Gestor de Tareas permitió aplicar conocimientos relacionados con el desarrollo de aplicaciones web modernas, la organización de código mediante componentes, el uso de TypeScript, la autenticación de usuarios, la integración con servicios externos y el despliegue de aplicaciones en la nube.

Adicionalmente, la integración de Firebase y Amazon SES permitió trabajar con servicios reales de autenticación y envío de correos electrónicos.

La utilización de herramientas de inteligencia artificial facilitó el proceso de desarrollo, la resolución de inconvenientes técnicos, la configuración de servicios y la elaboración de documentación.

**Proyecto desarrollado con fines académicos y de aprendizaje tecnológico.**
