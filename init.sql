-- init.sql
drop user if exists 'backend'@'%';
create user 'backend'@'%' identified by 'Back3nd@LTLAE';

create database if not exists RestaurantOrder CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

grant select, insert, update, delete on RestaurantOrder.* to 'backend'@'%';

flush privileges;

use RestaurantOrder;
drop table if exists Menu;
create table Menu (
    dish_name varchar(50) not null,
    dish_price float,
    dish_description varchar(200),
    dish_category varchar(50),
    dish_sold_out boolean,
    dish_picture varchar(200)  -- picture path
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

drop table if exists Orders;
create table Orders (
    table_number int not null,
    dish_name varchar(50) not null,
    dish_amount int not null
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

commit;