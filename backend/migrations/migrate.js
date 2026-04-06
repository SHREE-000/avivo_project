require("dotenv").config();
const mysql = require("mysql2/promise");

const DB_NAME = process.env.DB_NAME || "avivo_users";

const CREATE_TABLE = `
CREATE TABLE IF NOT EXISTS users (
  id                  INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  first_name          VARCHAR(80)      NOT NULL,
  last_name           VARCHAR(80)      NOT NULL,
  email               VARCHAR(255)     NOT NULL UNIQUE,
  phone               VARCHAR(30)      DEFAULT NULL,
  age                 TINYINT UNSIGNED DEFAULT NULL,
  gender              ENUM('male','female','other') DEFAULT NULL,
  image_url           VARCHAR(512)     DEFAULT NULL,
  company_name        VARCHAR(150)     DEFAULT NULL,
  company_department  VARCHAR(100)     DEFAULT NULL,
  role                VARCHAR(100)     DEFAULT NULL,
  address_line        VARCHAR(255)     DEFAULT NULL,
  city                VARCHAR(100)     DEFAULT NULL,
  state               VARCHAR(100)     DEFAULT NULL,
  country             VARCHAR(100)     DEFAULT NULL,
  postal_code         VARCHAR(20)      DEFAULT NULL,
  created_at          TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_email (email),
  INDEX idx_country (country),
  INDEX idx_company (company_name),
  INDEX idx_role    (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
`;

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "3306", 10),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
  });

  try {
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ Database "${DB_NAME}" ensured.`);

    await conn.query(`USE \`${DB_NAME}\``);

    await conn.query(CREATE_TABLE);
    console.log("✅ Table `users` ensured.");
    console.log("\nMigration complete. Run `npm run seed` to populate sample data.");
  } catch (err) {
    console.error("❌ Migration failed:", err.message);
    process.exit(1);
  } finally {
    await conn.end();
  }
})();