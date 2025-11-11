from flask import Blueprint, jsonify, request

recetas_bp = Blueprint('recetas', __name__)

# Base de datos dummy en memoria
recetas = [
    {"id": 1, "nombre": "Ensalada César", "ingredientes": ["lechuga", "pollo", "queso parmesano"], "tiempo_preparacion": 15},
    {"id": 2, "nombre": "Spaghetti Boloñesa", "ingredientes": ["pasta", "carne molida", "salsa de tomate"], "tiempo_preparacion": 30},
]

@recetas_bp.route('/recetas', methods=['GET'])
def obtener_recetas():
    return jsonify(recetas)

@recetas_bp.route('/recetas/<int:receta_id>', methods=['GET'])
def obtener_receta(receta_id):
    receta = next((r for r in recetas if r["id"] == receta_id), None)
    if receta:
        return jsonify(receta)
    return jsonify({"error": "Receta no encontrada"}), 404

@recetas_bp.route('/recetas', methods=['POST'])
def crear_receta():
    nueva_receta = request.get_json()
    nueva_receta["id"] = len(recetas) + 1
    recetas.append(nueva_receta)
    return jsonify(nueva_receta), 201
