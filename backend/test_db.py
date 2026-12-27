
from DATABASE.db import get_db_connection

try:
    connection = get_db_connection()

    if connection.is_connected():
        print("SUCCESS: MySQL connected to SurakshitPay!")

        cursor = connection.cursor()
        cursor.execute("SHOW TABLES")

        print("Available tables:")

        for table in cursor.fetchall():
            print(table[0])

        cursor.close()
        connection.close()

except Exception as error:
    print("Database connection failed:", error)
