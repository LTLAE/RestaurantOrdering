import mysql.connector
import os
from main import TEST_ENV

if TEST_ENV:
    db_host = "127.0.0.1"
    db_user = "backend"
    db_password = "Back3nd@LTLAE"
    db_name = "RestaurantOrder"
else:
    db_host = os.getenv('DB_HOST')
    db_user = os.getenv('DB_USER')
    db_password = os.getenv('DB_PASSWORD')
    db_name = os.getenv('DB_NAME')
    print("Database environment:\nHost: ", db_host, "\nUser: ", db_user, "\nPassword: ", db_password, "\nDatabase: ",
          db_name)
    if db_host is None:
        print("Can't find DB_HOST, exiting...")
        exit(1)
    if db_user is None:
        print("Can't find DB_USER, exiting...")
        exit(1)
    if db_password is None:
        print("Can't find DB_PASSWORD, exiting...")
        exit(1)
    if db_name is None:
        print("Can't find DB_NAME, exiting...")
        exit(1)


def get_db_connection():
    """创建数据库连接，配置正确的字符集"""
    return mysql.connector.connect(
        host=db_host,
        user=db_user,
        password=db_password,
        database=db_name,
        charset='utf8mb4',
        collation='utf8mb4_unicode_ci',
        use_unicode=True
    )


# table Menu:
# dish_name char(50) not null,
# dish_price float,
# dish_description char(200),
# dish_category char(50),
# dish_sold_out boolean,
# dish_picture char(200)  # picture path

def db_get_menu():
    print("Received get_menu")
    db = get_db_connection()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM Menu")
    menu = cursor.fetchall()
    cursor.close()
    db.close()
    print("Success, returning menu.")
    return menu  # [tuple, tuple, ...]


def db_update_menu(operation, dish_name, dish_price=None, dish_description=None, dish_category=None, dish_sold_out=None, dish_picture=None):
    print(f"Received update_menu: {operation}, ", end="")
    db = get_db_connection()
    cursor = db.cursor()
    print(f"updating {dish_name}.")
    if operation == "add":
        # if image not changed, do not update dish_picture
        if dish_picture is None:
            cursor.execute("INSERT INTO Menu (dish_name, dish_price, dish_description, dish_category, dish_sold_out) VALUES (%s, %s, %s, %s, %s)",(dish_name, dish_price, dish_description, dish_category, dish_sold_out))
        else:
            cursor.execute("INSERT INTO Menu (dish_name, dish_price, dish_description, dish_category, dish_sold_out, dish_picture) VALUES (%s, %s, %s, %s, %s, %s)",(dish_name, dish_price, dish_description, dish_category, dish_sold_out, dish_picture))
    elif operation == "rm":
        cursor.execute("DELETE FROM Menu WHERE dish_name = %s", (dish_name,))

    db.commit()
    cursor.close()
    db.close()
    print("Success.")
    return

# table Orders:
# table_number int not null,
# dish_name char(50) not null,
# dish_amount int not null,

def db_get_order(table):
    print(f"Received get_order: table {table}")
    db = get_db_connection()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM Orders WHERE table_number = %s", (table,))
    order = cursor.fetchall()
    cursor.close()
    db.close()
    print("Success, returning order.")
    return order  # [tuple, tuple, ...]


def db_update_order(table, operation, dish_name):
    print(f"Received update_order: table {table}, ", end="")
    db = get_db_connection()
    cursor = db.cursor()
    print(f"updating {dish_name}.")
    if operation == "add":
        cursor.execute("SELECT EXISTS( SELECT 1 FROM Orders WHERE table_number = %s AND dish_name = %s)",
                       (table, dish_name))
        dish_exists = cursor.fetchall()
        if dish_exists[0][0]:  # True
            cursor.execute("UPDATE Orders SET dish_amount = dish_amount + 1 WHERE table_number = %s AND dish_name = %s",
                           (table, dish_name))
        else:
            cursor.execute("INSERT INTO Orders (table_number, dish_name, dish_amount) VALUES (%s, %s, 1)",
                           (table, dish_name))
    elif operation == "rm":
        cursor.execute("SELECT dish_amount FROM Orders WHERE table_number = %s AND dish_name = %s", (table, dish_name))
        result = cursor.fetchone()
        if result and result[0] > 1:
            cursor.execute("UPDATE Orders SET dish_amount = dish_amount - 1 WHERE table_number = %s AND dish_name = %s",
                           (table, dish_name))
        else:
            cursor.execute("DELETE FROM Orders WHERE table_number = %s AND dish_name = %s", (table, dish_name))
    elif operation == "clear":
        cursor.execute("DELETE FROM Orders WHERE table_number = %s", (table,))

    db.commit()
    cursor.close()
    db.close()
    print("Success.")
    return

