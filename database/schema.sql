CREATE DATABASE IF NOT EXISTS kitabghar;
USE kitabghar;
CREATE TABLE customers (customer_id INT AUTO_INCREMENT PRIMARY KEY, cust_first_name VARCHAR(50) NOT NULL, cust_last_name VARCHAR(50), dob DATE, gender VARCHAR(2), role ENUM('admin','author','customer') DEFAULT 'customer', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE login (customer_id INT NOT NULL, username VARCHAR(50) NOT NULL UNIQUE, password VARCHAR(100) NOT NULL, FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE);
CREATE TABLE customer_details (customer_id INT NOT NULL, city VARCHAR(50), state VARCHAR(50), zip VARCHAR(20), phone_number VARCHAR(15), email_id VARCHAR(100) UNIQUE, FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE);
CREATE TABLE authors (author_id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, bio TEXT);
CREATE TABLE categories (category_id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(50) NOT NULL, description VARCHAR(100));
CREATE TABLE ebooks (ebook_id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(150) NOT NULL, author_id INT, category_id INT, price DECIMAL(8,2) NOT NULL DEFAULT 0, description TEXT, cover_image VARCHAR(200), pdf_file VARCHAR(200), status ENUM('published','draft','archived') DEFAULT 'published', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (author_id) REFERENCES authors(author_id), FOREIGN KEY (category_id) REFERENCES categories(category_id));
CREATE TABLE orders (order_id INT AUTO_INCREMENT PRIMARY KEY, customer_id INT NOT NULL, total_amount DECIMAL(8,2), status ENUM('pending','completed','cancelled') DEFAULT 'pending', order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (customer_id) REFERENCES customers(customer_id));
CREATE TABLE order_items (item_id INT AUTO_INCREMENT PRIMARY KEY, order_id INT NOT NULL, ebook_id INT NOT NULL, price DECIMAL(8,2), FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE, FOREIGN KEY (ebook_id) REFERENCES ebooks(ebook_id));
CREATE TABLE payments (payment_id INT AUTO_INCREMENT PRIMARY KEY, order_id INT NOT NULL, method VARCHAR(30), amount DECIMAL(8,2), paid_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE);
CREATE TABLE reviews (review_id INT AUTO_INCREMENT PRIMARY KEY, ebook_id INT NOT NULL, customer_id INT NOT NULL, rating TINYINT NOT NULL, comment TEXT, approved BOOLEAN DEFAULT TRUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (ebook_id) REFERENCES ebooks(ebook_id) ON DELETE CASCADE, FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE);
CREATE TABLE bookmarks (bookmark_id INT AUTO_INCREMENT PRIMARY KEY, customer_id INT NOT NULL, ebook_id INT NOT NULL, page_no INT DEFAULT 1, FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE, FOREIGN KEY (ebook_id) REFERENCES ebooks(ebook_id) ON DELETE CASCADE);
CREATE TABLE reading_progress (customer_id INT NOT NULL, ebook_id INT NOT NULL, last_page INT DEFAULT 1, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, PRIMARY KEY (customer_id, ebook_id), FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE, FOREIGN KEY (ebook_id) REFERENCES ebooks(ebook_id) ON DELETE CASCADE);
CREATE TABLE notifications (notification_id INT AUTO_INCREMENT PRIMARY KEY, customer_id INT, message VARCHAR(255), is_read BOOLEAN DEFAULT FALSE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE);

INSERT INTO categories (name, description) VALUES ('Programming','Coding and software'),('Fiction','Novels and stories'),('Science','Science and technology'),('History','Historical works'),('Self-Help','Personal growth');
INSERT INTO authors (name, bio) VALUES ('Herbert Schildt','Programming author'),('Munshi Premchand','Hindi and Urdu novelist');
INSERT INTO ebooks (title, author_id, category_id, price, description, status) VALUES
('Java: The Complete Reference',1,1,34.00,'A complete guide to Java programming.','published'),
('C Programming Made Easy',1,1,345.00,'Learn C from the basics.','published'),
('Godaan',2,2,150.00,'A classic novel of rural India.','published'),
('Gaban',2,2,120.00,'A story of greed and honesty.','published');
-- Sample reviews (run after backend/seed.js so customer_id 2 exists)
-- INSERT INTO reviews (ebook_id, customer_id, rating, comment) VALUES (1,2,5,'Very clear explanations.'),(3,2,4,'A timeless classic.');
INSERT INTO authors (name, bio) VALUES ('Yuval Noah Harari','Historian and author'),('Robert Kiyosaki','Personal finance author'),('Carl Sagan','Astronomer and science writer'),('Rabindranath Tagore','Nobel-winning poet and writer');
INSERT INTO ebooks (title, author_id, category_id, price, description, status) VALUES
('Let Us C',1,1,199.00,'Beginner-friendly C programming.','published'),
('Data Structures in Java',1,1,249.00,'Lists, trees and graphs explained.','published'),
('Python Basics',1,1,0.00,'Free introduction to Python.','published'),
('Sapiens',3,4,399.00,'A brief history of humankind.','published'),
('Homo Deus',3,4,379.00,'A brief history of tomorrow.','published'),
('Rich Dad Poor Dad',4,5,299.00,'Lessons on money and investing.','published'),
('Cosmos',5,3,349.00,'A journey through the universe.','published'),
('Pale Blue Dot',5,3,329.00,'Humanity future in space.','published'),
('Gitanjali',6,2,99.00,'Collection of poems and songs.','published'),
('The Home and the World',6,2,129.00,'A novel of love and nationalism.','published'),
('Nirmala',2,2,110.00,'A social novel by Premchand.','published');

INSERT INTO authors (name, bio) VALUES
('George Orwell','English novelist and essayist known for political and dystopian fiction'),
('Jane Austen','English novelist celebrated for her wit and social commentary'),
('Harper Lee','American novelist known for Southern Gothic and social themes'),
('F. Scott Fitzgerald','American novelist associated with the Jazz Age'),
('J. R. R. Tolkien','English author and scholar known for epic fantasy'),
('James Clear','Author and researcher known for practical ideas on habits'),
('Stephen Hawking','Theoretical physicist and bestselling science author'),
('Frank Herbert','American science-fiction author known for ecological and political worldbuilding');

INSERT INTO ebooks (title, author_id, category_id, price, description, status) VALUES
('1984',7,2,249.00,'A landmark dystopian novel about surveillance, truth and individual freedom.','published'),
('Animal Farm',7,2,149.00,'A political allegory exploring power, corruption and revolution.','published'),
('Pride and Prejudice',8,2,179.00,'A witty classic about family, first impressions and the search for love.','published'),
('Emma',8,2,169.00,'A charming story of friendship, matchmaking and personal growth.','published'),
('To Kill a Mockingbird',9,2,289.00,'A powerful American classic about justice, empathy and childhood in the South.','published'),
('The Great Gatsby',10,2,199.00,'A defining portrait of ambition, wealth and lost dreams in the Jazz Age.','published'),
('The Hobbit',11,2,299.00,'A beloved fantasy adventure following Bilbo Baggins beyond the familiar world.','published'),
('Atomic Habits',12,5,349.00,'A practical guide to building good habits and breaking harmful ones.','published'),
('A Brief History of Time',13,3,399.00,'An accessible exploration of the universe, time and modern cosmology.','published'),
('Dune',14,2,399.00,'An epic science-fiction story of politics, ecology and prophecy on a distant desert planet.','published');
