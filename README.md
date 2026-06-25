# App Beneficiarios

Aplicación web CRUD desarrollada con Next.js y MySQL en Railway, siguiendo el patrón MVC.

## Requisitos
- Node.js instalado (versión LTS recomendada)
- Credenciales de conexión a Railway

## Instalación

### 1. Clonar el repositorio
git clone https://github.com/DanielNandez/AppBeneficiarios.git
cd AppBeneficiarios

### 2. Instalar dependencias
npm install

### 3. Crear el archivo .env.local
Crear un archivo llamado .env.local en la raíz del proyecto con el siguiente contenido:
DATABASE_URL="mysql://root:PASSWORD@kodama.proxy.rlwy.net:25334/railway"
Nota: Solicitar la contraseña al administrador del proyecto.

### 4. Correr el proyecto
npm run dev

### 5. Abrir en el navegador
http://localhost:3000/localidades

## Vistas disponibles

### CRUD completo
- /localidades → Gestión de localidades
- /sexo → Gestión de sexo
- /edad → Gestión de edad

### Consultas
- /convocatoria → Consulta de convocatorias
- /institucion → Consulta de instituciones
- /sisben → Consulta de sisben

## Estructura del proyecto
app/
├── api/          → Controladores
├── localidades/  → Vista CRUD localidades
├── sexo/         → Vista CRUD sexo
├── edad/         → Vista CRUD edad
├── convocatoria/ → Vista consulta
├── institucion/  → Vista consulta
└── sisben/       → Vista consulta
db/
└── conection.js  → Conexión a Railway
models/           → Modelos (lógica SQL)
.env.local        → Variables de entorno (no se sube a GitHub)

## Tecnologías
- Next.js 16
- MySQL2
- Railway (base de datos en la nube)


## Conexión a DBeaver

### Datos de conexión
- Host: 
- Port: 
- Username: 
- Password: 
- Database: 

### Pasos para conectar
1. Abrir DBeaver
2. Clic en Nueva Conexión (icono de enchufe)
3. Seleccionar MySQL
4. Ingresar los datos de conexión de arriba
5. Clic en Test Connection para verificar
6. Clic en Finish

### Ejecutar script SQL
1. Clic derecho sobre la base de datos en el panel izquierdo
2. Seleccionar SQL Editor → Open SQL Script
3. Pegar el script SQL
4. Seleccionar todo con Ctrl + A
5. Ejecutar con Alt + X
6. Refrescar la base de datos con F5

### Notas importantes
- Usar siempre la URL pública de Railway, no la interna
- Hacer F5 o Refresh después de ejecutar para ver los cambios
- Si la conexión falla, verificar en Railway que el puerto no haya cambiado
- Hacer backup antes de modificar datos: clic derecho sobre la BD → Tools → Dump Database

### evidencias

VENTANA INICIO

## Evidencias

### Página Principal
![Página Principal](evidencias/1.png)

### Localidades
![Localidades](evidencias/2.png)

### Sexo
![Sexo](evidencias/3.png)

### Edad
![Edad](evidencias/4.png)

### Convocatoria
![Convocatoria](evidencias/5.png)

### Institución
![Institución](evidencias/6.png)

### Sisben
![Sisben](evidencias/7.png)