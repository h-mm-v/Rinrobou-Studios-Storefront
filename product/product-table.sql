CREATE DATABASE IF NOT EXISTS rinrobou;
USE rinrobou;

CREATE TABLE IF NOT EXISTS Product 
(
    Product_ID INT AUTO_INCREMENT PRIMARY KEY,
    Product_Name VARCHAR(100) NOT NULL,
    Category VARCHAR(100),
    Price DECIMAL(10,2) NOT NULL,
    Waitlist_Active BOOLEAN NOT NULL DEFAULT FALSE,
    Waitlist_Count INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS ProductImage (
    Image_ID INT AUTO_INCREMENT PRIMARY KEY,
    Product_ID INT NOT NULL,
    Image_Path VARCHAR(500) NOT NULL,
    Display_Order INT NOT NULL DEFAULT 0,

    FOREIGN KEY (Product_ID)
        REFERENCES Product(Product_ID)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ProductDetail (
    Detail_ID INT AUTO_INCREMENT PRIMARY KEY,
    Product_ID INT NOT NULL,
    Detail_Text TEXT NOT NULL,
    Display_Order INT NOT NULL,

    FOREIGN KEY (Product_ID)
        REFERENCES Product(Product_ID)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ProductReview (
	Review_ID INT AUTO_INCREMENT PRIMARY KEY,
    Product_ID INT NOT NULL,
    Reviewer_Name VARCHAR(100) NOT NULL DEFAULT 'Anonymous',
    Review_Rating DECIMAL(2,1) NOT NULL,
    Review_Text TEXT,
    Review_Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Review_ImagePath VARCHAR(500),
    
    CONSTRAINT chk_review_rating
        CHECK (Review_Rating BETWEEN 1.0 AND 5.0),

    FOREIGN KEY (Product_ID)
        REFERENCES Product(Product_ID)
        ON DELETE CASCADE
);