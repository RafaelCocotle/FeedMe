from flask import Blueprint, request, jsonify
from backend.db import fetch_all, fetch_one, execute

utensilios_bp = Blueprint("utensilios", __name__, url_prefix="/api/utensilios")

# Obtener todos los utensilios de un usuario
@utensilios_bp.route("/<int:user_id>", methods=["GET"])
def get_utensilios(user_id):
    rows = fetch_all("SELECT id, name, description, quantity FROM utensilios WHERE user_id = %s ORDER BY id", (user_id,))
    utensilios = []
    for r in rows:
        utensilios.append({
            "id": r[0],
            "name": r[1],
            "description": r[2],
            "quantity": r[3]
        })
    return jsonify(utensilios)

# Crear un utensilio
@utensilios_bp.route("/", methods=["POST"])
def create_utensilio():
    data = request.get_json()
    name = data.get("name")
    description = data.get("description")
    quantity = data.get("quantity")
    user_id = data.get("user_id")

    execute(
        "INSERT INTO utensilios (name, description, quantity, user_id) VALUES (%s, %s, %s, %s)",
        (name, description, quantity, user_id)
    )
    return jsonify({"message": "Utensilio agregado correctamente"}), 201

# Actualizar un utensilio
@utensilios_bp.route("/<int:utensilio_id>", methods=["PUT"])
def update_utensilio(utensilio_id):
    data = request.get_json()
    name = data.get("name")
    description = data.get("description")
    quantity = data.get("quantity")

    execute(
        "UPDATE utensilios SET name = %s, description = %s, quantity = %s, updated_at = NOW() WHERE id = %s",
        (name, description, quantity, utensilio_id)
    )
    return jsonify({"message": "Utensilio actualizado correctamente"})

# Eliminar un utensilio
@utensilios_bp.route("/<int:utensilio_id>", methods=["DELETE"])
def delete_utensilio(utensilio_id):
    execute("DELETE FROM utensilios WHERE id = %s", (utensilio_id,))
    return jsonify({"message": "Utensilio eliminado correctamente"})
