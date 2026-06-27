Estudiante: Valeria Corea Carmona
Sección: 11-5
Fecha: 23 Junio, 2026

Este proyecto es una aplicación web hecha con el framework Flask de 
Python. Sirve para gestionar una lista de contactos de la empresa 
Coca-Cola y utiliza un archivo de Excel (contactos.xlsx) como base 
de datos principal manipulada mediante la librería openpyxl.


1. Librerías que se deben de instalar : 

Para que el proyecto funcione, se necesita tener instalado Python en 
la computadora y dos librerías externas (Flask y Openpyxl). 

Para instalarlas, abra la terminal (el CMD de Windows o la terminal 
integrada de Visual Studio Code) y corra el siguiente comando:

pip install flask openpyxl



2. Estructura de las carpetas : 

Para que el sistema corra bien y no dé errores con las rutas de las 
páginas o los estilos, los archivos deben estar organizados dentro de 
la carpeta principal de la siguiente manera:

1. Carpeta Principal Valeria_Corea.zip : Es la raíz que contiene todo el proyecto.
2. Archivo app.py: Es el archivo principal de Python donde está todo el código del servidor de Flask.
3. Archivo contactos.xlsx: Es el archivo de Excel que funciona como la base de datos donde se guardan los contactos.
4. Archivo README.txt: Este mismo archivo de texto con las instrucciones de uso.
5. Carpeta templates/: Carpeta obligatoria donde van únicamente los archivos HTML de las pantallas:
   * index.html (Pantalla de inicio de sesión / Login).
   * agendaContactos.html (Pantalla principal con la tabla de contactos).
   * informacionUsuario.html (Formulario para editar al Usuario Principal).
   * detalleContacto.html (Pantalla para ver la información completa).
   * reporte.html (Pantalla que muestra los gráficos o métricas generales).
6. Carpeta static/: Carpeta obligatoria que guarda los archivos complementarios, dividida en:
   * Subcarpeta css/ (Hojas de estilo independientes para el diseño).
   * Subcarpeta js/ (Scripts de JavaScript independientes para las funciones en tiempo real).
   * Subcarpeta images/ (Logos de Coca-Cola, avatares e iconos de la interfaz).


3. Pasos para correr la aplicación : 


1. Abra la carpeta del proyecto en el editor de código Visual Studio Code.
2. Abra una nueva terminal (Terminal -> New Terminal).
3. Escriba el siguiente comando en la terminal para iniciar el servidor de Flask:
   
   python app.py

4. En la terminal saldrá un texto que indica que el servidor local ya está activo:
   * Running on http://127.0.0.1:5000
5. Deje esa terminal abierta (no la cierre), abra su navegador de internet (Cualquier navegador que usted desee) y entre a la siguiente dirección: http://127.0.0.1:5000


4. Datos de acceso para el login : 

Cuando cargue la página de inicio, el sistema le pedirá un usuario y 
una contraseña para entrar. Las credenciales quemadas en el código son:

- Usuario: admin
- Contraseña: 1234

Si pone los datos mal, el sistema tirará una alerta en la pantalla. Si 
los pone bien, lo dejará pasar directamente a la agenda de contactos.


