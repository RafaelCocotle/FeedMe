from flask import Blueprint, request, jsonify
from backend.db import fetch_all, fetch_one, execute

usuarios_bp = Blueprint("usuarios", __name__, url_prefix="/api/usuarios")

# Obtener todos los usuarios
@usuarios_bp.route("/", methods=["GET"])
def get_usuarios():
    rows = fetch_all("SELECT id, nombre, sexo, fecha_nacimiento FROM usuarios ORDER BY id")
    usuarios = []
    for r in rows:
        usuarios.append({
            "id": r[0],
            "nombre": r[1],
            "sexo": r[2],
            "fecha_nacimiento": str(r[3])
        })
    return jsonify(usuarios)

# Crear un nuevo usuario
@usuarios_bp.route("/", methods=["POST"])
def create_usuario():
    data = request.get_json()
    nombre = data.get("nombre")
    contraseña = data.get("contraseña")
    sexo = data.get("sexo")
    fecha = data.get("fecha_nacimiento")

    execute(
        "INSERT INTO usuarios (nombre, contraseña, sexo, fecha_nacimiento) VALUES (%s, %s, %s, %s)",
        (nombre, contraseña, sexo, fecha)
    )
    return jsonify({"message": "Usuario creado correctamente"}), 201

# Login simple
@usuarios_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    nombre = data.get("nombre")
    contraseña = data.get("contraseña")

    user = fetch_one(
        "SELECT id, nombre FROM usuarios WHERE nombre = %s AND contraseña = %s",
        (nombre, contraseña)
    )
    if user:
        return jsonify({"message": "Login exitoso", "user": {"id": user[0], "nombre": user[1]}})
    else:
        return jsonify({"error": "Usuario o contraseña incorrectos"}), 401
