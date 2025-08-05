from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from database_op import *
import os
from PIL import Image

app = Flask(__name__, static_folder='.', static_url_path='/', template_folder='.')

TEST_ENV = False
if TEST_ENV:
    CORS(app)
else:
    print("Allowed origins: ", os.getenv("SERVER_ADDR"))
    CORS(app, resources={r"/*": {
        "origins": os.getenv("SERVER_ADDR"),
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }})


@app.route('/')
def home():
    return render_template('index.html')

@app.route('/get_menu')
def flask_get_menu():
    menu = db_get_menu()  # menu: [tuple, tuple, ...]
    # convert to json: {[dish_name: str, dish_price: float, dish_description: str, dish_category: str, dish_sold_out: bool], ...}
    menu_json = []
    for dish in menu:
        dish_json = {
            'dish_name': dish[0],
            'dish_price': dish[1],
            'dish_description': dish[2],
            'dish_category': dish[3],
            'dish_sold_out': dish[4],
            'dish_picture': dish[5] if len(dish) > 5 else None  # dish_picture is optional
        }
        menu_json.append(dish_json)

    # remove all images that are not in the menu
    # ha... This is an o(n)^2 operation, but the number of images is small, time cost would much less than internet latency
    for file in os.listdir('dish_images'):
        if file not in [os.path.basename(dish['dish_picture']) for dish in menu_json if dish['dish_picture']]:
            try:
                os.remove(os.path.join('dish_images', file))
            except Exception as e:
                print(f"Error removing file {file}: {e}")

    return jsonify(menu_json)

@app.route('/update_menu', methods=['POST'])
def flask_update_menu():
    # operation: "add", "rm"
    operation = request.form.get('operation')
    dish_name = request.form.get('dish_name')
    dish_price = request.form.get('dish_price')
    dish_description = request.form.get('dish_description')
    dish_category = request.form.get('dish_category')
    dish_sold_out = request.form.get('dish_sold_out', 'false').lower() == 'true'

    # if dish image uploaded
    dish_picture = None  # path to image file: ./dish_images/{dish_name}.jpg
    if 'dish_picture' in request.files:
        dish_picture_file = request.files['dish_picture']
        image = Image.open(dish_picture_file.stream)
        # convert to RGB if not
        if image.mode != 'RGB':
            image = image.convert('RGB')
        # save to ./dish_images/{dish_name}.jpg
        dish_picture = os.path.join('dish_images', dish_name + '.jpg')
        image.save(dish_picture, 'JPEG')  # save as JPEG

    try:
        # Convert price to float if provided
        if dish_price:
            dish_price = float(dish_price)
        
        db_update_menu(operation, dish_name, dish_price, dish_description, dish_category, dish_sold_out, dish_picture)
        return jsonify({"status": "success", "operation": operation, "dish_name": dish_name})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 400

@app.route('/get_order')
def flask_get_order():
    table = request.args.get('table')
    order = db_get_order(table)  # order: [tuple, tuple, ...] where each tuple is (table_number, dish_name, dish_amount)
    # For frontend compatibility, we need to expand each order item by its amount
    # and get dish details from menu for each item
    menu = db_get_menu()  # Get full menu to look up dish details
    menu_dict = {dish[0]: dish for dish in menu}  # Create lookup dict by dish_name
    
    order_json = []
    for order_item in order:
        table_number, dish_name, dish_amount = order_item
        if dish_name in menu_dict:
            dish_details = menu_dict[dish_name]
            # Add one entry for each quantity of the dish
            for _ in range(dish_amount):
                dish_json = {
                    'dish_name': dish_details[0],
                    'dish_price': dish_details[1],
                    'dish_description': dish_details[2],
                    'dish_category': dish_details[3],
                    'dish_sold_out': dish_details[4]
                }
                order_json.append(dish_json)
    return jsonify(order_json)

@app.route('/update_order', methods=['POST'])
def flask_update_order():
    table = request.json.get('table')
    # operation: "add", "rm", "clear"
    operation = request.json.get('operation')
    dish_name = request.json.get('dish_name')  # if clear order, dish_name is None
    db_update_order(table, operation, dish_name)
    return jsonify({"status": "success", "table": table, "operation": operation, "dish_name": dish_name})

@app.route('/check_out')  # check out aka delete all orders for a table
def flask_check_out():
    table = request.args.get('table')
    db_update_order(table, "clear", None)
    return jsonify({"status": "success", "table": table, "operation": "clear"})

@app.route('/get_config')
def flask_get_config():
    # pass SERVER_ADDR to frontend to satisfy CORS policy
    server_addr = os.getenv("SERVER_ADDR")
    if not server_addr:
        scheme = request.scheme  # http / https
        host = request.host  # url:port
        server_addr = f"{scheme}://{host}"
    
    config = {
        "api_base_url": server_addr,
        "version": "1.0.0"
    }
    return jsonify(config)


if __name__ == '__main__':
    # if dish_images directory does not exist, create it
    if not os.path.exists('dish_images'):
        os.makedirs('dish_images')
    # launch
    app.run(host='0.0.0.0', port=5000)  # default to 5000 if WEB_PORT is not set
