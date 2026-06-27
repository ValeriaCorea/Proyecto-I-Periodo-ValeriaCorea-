import os
from flask import Flask, render_template, request, redirect, url_for, jsonify
import openpyxl
from openpyxl import Workbook

app = Flask(__name__)

# Credenciales de prueba
USUARIO_CORRECTO = 'admin'
CONTRASENA_CORRECTA = '1234'

EXCEL_FILE = 'contactos.xlsx'

# Función auxiliar para asegurar que el archivo Excel exista con sus cabeceras
def inicializar_excel():
    if not os.path.exists(EXCEL_FILE):
        wb = Workbook()
        ws = wb.active
        ws.title = "Contactos"
        # Cabeceras exactas
        ws.append(["Nombre", "Apellido", "Cargo", "Teléfono", "Correo", "Departamento", "Sucursal", "Favorito"])
        wb.save(EXCEL_FILE)

inicializar_excel()


# RUTA PRINCIPAL (Login)

@app.route('/', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        usuario = request.form.get('usuario')
        contrasena = request.form.get('contrasena')
        
        if usuario == USUARIO_CORRECTO and contrasena == CONTRASENA_CORRECTA:
            return redirect(url_for('agenda'))
        else:
            return render_template('index.html', error='Usuario o contraseña incorrectos')
            
    return render_template('index.html')


# RUTA DE LA AGENDA (Lectura y visualización)

@app.route('/agenda')
def agenda():
    inicializar_excel()
    wb = openpyxl.load_workbook(EXCEL_FILE)
    ws = wb.active
    
    contactos = []
    # Omitimos la primera fila que contiene las cabeceras
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[0] or row[4]:  
            contactos.append({
                "nombre": row[0] if row[0] else "",
                "apellido": row[1] if row[1] else "",
                "cargo": row[2] if row[2] else "",
                "telefono": row[3] if row[3] else "",
                "correo": row[4] if row[4] else "",
                "departamento": row[5] if row[5] else "",
                "sucursal": row[6] if row[6] else "",
                "favorito": row[7] if row[7] else "No"
            })
            
    total_contactos = len(contactos)
    return render_template('agendaContactos.html', contactos=contactos, total=total_contactos)


#  RUTA PARA GUARDAR UN NUEVO CONTACTO

@app.route('/agregar_contacto', methods=['POST'])
def agregar_contacto():
    nombre = request.form.get('nombre', '').strip()
    apellido = request.form.get('apellido', '').strip() 
    cargo = request.form.get('cargo', '')
    telefono = request.form.get('telefono', '').strip()
    correo = request.form.get('correo', '').strip()
    departamento = request.form.get('departamento', '')
    sucursal = request.form.get('sucursal', '')
    favorito = "Sí" if request.form.get('favorito') else "No"

    # --- VALIDACIONES DEL SERVIDOR ---
    if not nombre or not apellido or not telefono or not correo:
        return jsonify({"status": "error", "message": "Todos los campos (Nombre, Apellido, Teléfono y Correo) son obligatorios."}), 400
    
    # Validar longitud de teléfono (8 números)
    telefono_limpio = "".join(filter(str.isdigit, telefono))
    if len(telefono_limpio) != 8:
        return jsonify({"status": "error", "message": "El número de teléfono debe tener exactamente 8 dígitos."}), 400

    if "@" not in correo or "." not in correo:
        return jsonify({"status": "error", "message": "Formato de correo electrónico inválido."}), 400

    try:
        wb = openpyxl.load_workbook(EXCEL_FILE)
        ws = wb.active
        ws.append([nombre, apellido, cargo, telefono_limpio, correo, departamento, sucursal, favorito])
        wb.save(EXCEL_FILE)
        return jsonify({"status": "success", "message": "Contacto guardado correctamente en Excel."})
    except Exception as e:
        return jsonify({"status": "error", "message": f"Error al guardar en el archivo Excel: {str(e)}"}), 500


# NUEVA RUTA PARA LA PANTALLA DE EDICIÓN

@app.route('/editar_usuario')
def editar_usuario():
    return render_template('informacionUsuario.html')


# NUEVA RUTA PARA ELIMINAR CONTACTO DE EXCEL

@app.route('/eliminar_contacto', methods=['POST'])
def eliminar_contacto():
    correo_a_eliminar = request.form.get('correo', '').strip()
    
    if not correo_a_eliminar:
        return jsonify({"status": "error", "message": "No se proporcionó un correo válido."}), 400

    try:
        wb = openpyxl.load_workbook(EXCEL_FILE)
        ws = wb.active
        
        fila_encontrada = None
        
        # Recorremos las filas buscando la coincidencia en la columna Correo (índice 4)
        for row in ws.iter_rows(min_row=2):
            celda_correo = row[4].value
            if celda_correo and str(celda_correo).strip() == correo_a_eliminar:
                fila_encontrada = row[0].row  # Captura el número de fila exacto en Excel
                break
        
        if fila_encontrada:
            ws.delete_rows(fila_encontrada, 1) # Borra la fila del contacto
            wb.save(EXCEL_FILE) # Guarda el Excel actualizado
            return jsonify({"status": "success", "message": "Contacto eliminado correctamente del Excel."})
        else:
            return jsonify({"status": "error", "message": "No se encontró ningún contacto con ese correo."}), 404
            
    except Exception as e:
        return jsonify({"status": "error", "message": f"Error al modificar el Excel: {str(e)}"}), 500


# NUEVA RUTA PARA ACTUALIZAR CONTACTO EN EXCEL 
@app.route('/actualizar_contacto', methods=['POST'])
def actualizar_contacto():
    correo_original = request.form.get('correo_original', '').strip()
    nombre = request.form.get('nombre', '').strip()
    apellido = request.form.get('apellido', '').strip()
    cargo = request.form.get('cargo', '')
    telefono = request.form.get('telefono', '').strip()
    correo_nuevo = request.form.get('correo', '').strip()
    departamento = request.form.get('departamento', '')
    sucursal = request.form.get('sucursal', '')
    favorito = request.form.get('favorito', 'No')

    try:
        wb = openpyxl.load_workbook(EXCEL_FILE)
        ws = wb.active
        
        fila_encontrada = None
        for row in ws.iter_rows(min_row=2):
            if row[4].value and str(row[4].value).strip() == correo_original:
                fila_encontrada = row[0].row
                break
                
        if fila_encontrada:
            ws.cell(row=fila_encontrada, column=1, value=nombre)
            ws.cell(row=fila_encontrada, column=2, value=apellido)
            ws.cell(row=fila_encontrada, column=3, value=cargo)
            ws.cell(row=fila_encontrada, column=4, value=telefono)
            ws.cell(row=fila_encontrada, column=5, value=correo_nuevo)
            ws.cell(row=fila_encontrada, column=6, value=departamento)
            ws.cell(row=fila_encontrada, column=7, value=sucursal)
            ws.cell(row=fila_encontrada, column=8, value=favorito)
            
            wb.save(EXCEL_FILE)
            return jsonify({"status": "success", "message": "Contacto actualizado correctamente."})
        else:
            return jsonify({"status": "error", "message": "No se encontró el contacto original."}), 404
            
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500



# NUEVA RUTA: DETALLE COMPLETO DEL CONTACTO 

@app.route('/contacto/<correo>')
def ver_detalle_contacto(correo):
    inicializar_excel()
    wb = openpyxl.load_workbook(EXCEL_FILE)
    ws = wb.active
    
    contacto_encontrado = None
    
    # Buscamos en el Excel el contacto que coincida con el correo seleccionado
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[4] and str(row[4]).strip() == correo.strip():
            contacto_encontrado = {
                "nombre": row[0] if row[0] else "",
                "apellido": row[1] if row[1] else "",
                "cargo": row[2] if row[2] else "",
                "telefono": row[3] if row[3] else "",
                "correo": row[4] if row[4] else "",
                "departamento": row[5] if row[5] else "",
                "sucursal": row[6] if row[6] else "",
                "favorito": row[7] if row[7] else "No",
                # Si la fila no tiene fecha asignada aún, colocamos la fecha actual por defecto
                "fecha_ingreso": row[8] if len(row) > 8 and row[8] else "24/05/2026"
            }
            break
            
    if not contacto_encontrado:
        return "<h3>Error: El contacto solicitado no existe o fue eliminado del sistema.</h3>", 404
        
    return render_template('detalleContacto.html', contacto=contacto_encontrado)


# RUTA DEL REPORTE GENERAL (PROCESAMIENTO DIRECTO EN EXCEL)

@app.route('/reporte')
def reporte():
    inicializar_excel()
    
    try:
        wb = openpyxl.load_workbook(EXCEL_FILE, data_only=True)
        ws = wb.active
        
        # Inicializamos los contadores de departamentos
        deptos = {
            "ventas": 0,
            "marketing": 0,
            "finanzas": 0,
            "logistica": 0,
            "produccion": 0
        }
        
        # Inicializamos los contadores de sucursales
        sucursales = {
            "san jose": 0,
            "alajuela": 0,
            "heredia": 0,
            "cartago": 0,
            "puntarenas": 0,
            "limon": 0,
            "guanacaste": 0
        }
        
        total_contactos = 0
        total_favoritos = 0
        
        # Recorremos el Excel desde la fila 2 para calcular la matemática en vivo
        for row in ws.iter_rows(min_row=2, values_only=True):
            # Validamos que al menos exista nombre o correo para contar la fila como un contacto válido
            if row[0] or row[4]:
                total_contactos += 1
                
                # Obtener y limpiar el departamento de la columna F (índice 5)
                val_depto = str(row[5]).strip().lower() if row[5] else ""
                # Mapeo por palabras clave por si varía el texto o tildes
                if "vent" in val_depto: deptos["ventas"] += 1
                elif "mark" in val_depto: deptos["marketing"] += 1
                elif "finan" in val_depto: deptos["finanzas"] += 1
                elif "logis" in val_depto: deptos["logistica"] += 1
                elif "produc" in val_depto: deptos["produccion"] += 1
                
                # Obtener y limpiar la sucursal de la columna G (índice 6)
                val_sucursal = str(row[6]).strip().lower() if row[6] else ""
                # Mapeo por palabras clave omitiendo caracteres especiales
                if "jos" in val_sucursal: sucursales["san jose"] += 1
                elif "alajue" in val_sucursal: sucursales["alajuela"] += 1
                elif "here" in val_sucursal: sucursales["heredia"] += 1
                elif "cart" in val_sucursal: sucursales["cartago"] += 1
                elif "punta" in val_sucursal: sucursales["puntarenas"] += 1
                elif "lim" in val_sucursal: sucursales["limon"] += 1
                elif "guana" in val_sucursal: sucursales["guanacaste"] += 1
                
                # Obtener el favorito de la columna H (índice 7)
                val_fav = str(row[7]).strip().lower() if row[7] else ""
                if val_fav in ["sí", "si", "true", "1"]:
                    total_favoritos += 1

    except Exception as e:
        print(f"Error procesando la métrica del reporte: {str(e)}")
        # Valores de respaldo por si el archivo está bloqueado temporalmente
        total_contactos, total_favoritos = 0, 0
        deptos = {"ventas": 0, "marketing": 0, "finanzas": 0, "logistica": 0, "produccion": 0}
        sucursales = {"san jose": 0, "alajuela": 0, "heredia": 0, "cartago": 0, "puntarenas": 0, "limon": 0, "guanacaste": 0}

    # Le pasamos los datos calculados en vivo al renderizado del HTML
    return render_template('reporte.html', 
                           total=total_contactos,
                           favoritos=total_favoritos,
                           ventas=deptos["ventas"],
                           marketing=deptos["marketing"],
                           finanzas=deptos["finanzas"],
                           logistica=deptos["logistica"],
                           produccion=deptos["produccion"],
                           sanjose=sucursales["san jose"],
                           alajuela=sucursales["alajuela"],
                           heredia=sucursales["heredia"],
                           cartago=sucursales["cartago"],
                           puntarenas=sucursales["puntarenas"],
                           limon=sucursales["limon"],
                           guanacaste=sucursales["guanacaste"])




# CONTROL DE ARRANQUE 

if __name__ == '__main__':
    app.run(debug=True)