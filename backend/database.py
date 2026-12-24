import sqlite3

def create_table():
    connection = sqlite3.connect("equipment.db")
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS equipment (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            type TEXT NOT NULL,
            status TEXT NOT NULL
        )
    """)

    connection.commit()
    connection.close()


def insert_equipment(name, equipment_type, status):
    connection = sqlite3.connect("equipment.db")
    cursor = connection.cursor()

    cursor.execute(
        "INSERT INTO equipment (name, type, status) VALUES (?, ?, ?)",
        (name, equipment_type, status)
    )

    connection.commit()
    connection.close()

def get_equipment():
    connection = sqlite3.connect("equipment.db")
    cursor = connection.cursor()
    
    cursor.execute("SELECT * FROM equipment")
    rows = cursor.fetchall()
    connection.close()
    
    equipment_list = []

    for row in rows:
        equipment = {
            "id": row[0],
            "name": row[1],
            "type": row[2],
            "status": row[3]
        }

        equipment_list.append(equipment)

    return equipment_list
    
    
def update_equipment(equipment_id, name, equipment_type, status):
    connection = sqlite3.connect("equipment.db")
    cursor = connection.cursor()

    cursor.execute(
        "UPDATE equipment SET name = ?, type = ?, status = ? WHERE id = ?",
        (name, equipment_type, status, equipment_id)
    )

    connection.commit()
    connection.close()
    
def delete_equipment(equipment_id):
    connection = sqlite3.connect("equipment.db")
    cursor  = connection.cursor()
    
    cursor.execute(
        "DELETE FROM equipment WHERE id = ?",
        (equipment_id,)
    )
    
    connection.commit()
    connection.close()
    
create_table()
