Restaurant Ordering
----
## Blah-Blah
A simple restaurant ordering system. If you want to cooperate with your friends to make a feast, you can use this system to manage your orders easily.  
This project is built to have fun, so features and bugs may not be fully implemented or fixed. Feel free to issue or contact Tails.  
Most of the frontend code is written with what we called "vibe coding", a.k.a by AIs. Because Tails believe Javascript is EVIL and we would not touch it, even a single line.  
The backend is written in Python with Flask, and mysql database... does it sounds similar to the SE252 project? Yes exactly they are almost the same thing.  
Tails built this project in 6 hours and 2 more hours to deal with compatibility with my old machine. I have to say I can not imagine how my SE252 free rider teammates can not finish the very similar project in 15 weeks.  

## Features
- Add/Remove/Update dishes to the menu.
- Order dishes from the menu, show the order list to both the customer and the restaurant.
- Search for dishes in the menu. Fuzzy search, Pinyin and even ShuangPin(ZiRanMa) supported.
- Fundamentally fundamental UI, may not be very user-friendly or beautiful, and may have some problems with the layout on some devices.

## Build and Run
### With Docker
1. Get our code to your device, download zipped or clone as you like.  
2. Get docker and docker-compose.  
3. Fill your server address in docker-compose.yml/services/backend/environment/SERVER_ADDR.
4. `docker-compose up -d`

The website would be available at `http://localhost:5000`.

### I just want to have fun
1. Get our code to your device, download zipped or clone as you like.  
2. Open main.py, change TEST_ENV to True.  
3. Install requirements.  
4. `python main.py`  

Then go to `http://localhost:5000` in your browser.