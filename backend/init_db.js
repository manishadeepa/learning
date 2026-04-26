import mysql from 'mysql2/promise';

async function initializeDB() {
  console.log("Connecting to MySQL to initialize the LMS schema...");
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Divya123',
    });

    await connection.query('CREATE DATABASE IF NOT EXISTS lms_db;');
    await connection.query('USE lms_db;');

    console.log("Dropping old tables to reset schema...");
    await connection.query('DROP TABLE IF EXISTS attempts, courses, subjects, users;');

    console.log("Creating tables...");
    
    await connection.query(`
      CREATE TABLE users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL,
        department VARCHAR(100),
        class VARCHAR(100)
      );
    `);

    await connection.query(`
      CREATE TABLE subjects (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        staff_username VARCHAR(100) NOT NULL
      );
    `);

    await connection.query(`
      CREATE TABLE courses (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        difficulty VARCHAR(50),
        subject_id VARCHAR(50) NOT NULL,
        thumbnail TEXT
      );
    `);

    await connection.query(`
      CREATE TABLE attempts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        courseId VARCHAR(50) NOT NULL,
        userName VARCHAR(100) NOT NULL,
        score INT NOT NULL,
        attemptDate DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log("Seeding staff data...");
    await connection.query(`INSERT INTO users (username, password, role) VALUES ('admin', 'password', 'Admin')`);
    await connection.query(`INSERT INTO users (username, password, role) VALUES ('student', 'password', 'Student')`);
    
    // Seed Staff 1-5
    for(let i=1; i<=5; i++) {
        await connection.query(`INSERT INTO users (username, password, role) VALUES ('staff${i}', 'password', 'Staff')`);
    }

    console.log("Initialization complete!");
    process.exit(0);

  } catch (err) {
    console.error("Failed to initialize database:", err);
    process.exit(1);
  }
}

initializeDB();
