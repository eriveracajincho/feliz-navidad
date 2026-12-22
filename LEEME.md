# Navidad 2026 con base de datos en la nube (Firebase)

Los regalos se guardan en Firestore. Cualquier persona abre su regalo con el enlace o el código, sin iniciar sesión.

## 1. Crear el proyecto
1. Entra a https://console.firebase.google.com con tu cuenta de Google.
2. "Agregar proyecto", ponle un nombre y desactiva Google Analytics.

## 2. Crear la base de datos
1. Menú "Compilación" > "Firestore Database" > "Crear base de datos".
2. Elige "modo de producción" y una región cercana (por ejemplo southamerica-east1).

## 3. Conectar la página
1. Engranaje > "Configuración del proyecto" > "Tus apps" > icono web `</>`.
2. Registra la app y copia el objeto `firebaseConfig`.
3. Pega esos valores en `firebase-config.js`. (Esa clave no es secreta: la seguridad la dan las reglas del paso 4.)

## 4. Reglas de seguridad
1. Firestore Database > pestaña "Reglas".
2. Borra lo que haya, pega el contenido de `firestore.rules` y pulsa "Publicar".

## 5. Publicar la página en internet
Los enlaces de regalo solo funcionan si la página está en internet, no abierta desde tu computadora.
- Más fácil: entra a https://app.netlify.com/drop y arrastra la carpeta del proyecto. Te da un enlace público.
- También sirve GitHub Pages o Firebase Hosting.

## Cómo se usa
- Quien envía: llena el formulario, elige el regalo, pulsa "Envolver y guardar" y luego "Copiar enlace del regalo".
- Quien recibe: abre el enlace (o escribe el código en "¿Te enviaron un regalo?"). La caja se abre desde el 25 de diciembre.
- "Mis regalos enviados" muestra los que enviaste desde ese dispositivo y si ya fueron abiertos.
