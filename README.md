# School Management API

A production-ready REST API for managing schools and listing them by distance from a user's location. The API is built with Node.js, Express.js, MySQL, mysql2 connection pooling, Joi validation, centralized error handling, and clean MVC structure.

## Features

- Add school records with validated name, address, latitude, and longitude
- List all schools sorted by nearest distance from user coordinates
- Haversine Formula distance calculation in kilometers
- MySQL connection pooling with `mysql2/promise`
- Joi input validation
- Centralized error middleware
- Health check endpoint
- Request logging with `morgan`
- Environment-based configuration
- SQL schema with timestamps and coordinate index
- Postman collection with sample requests and responses
- Render and Railway deployment configuration

## Tech Stack

- Node.js
- Express.js
- MySQL
- mysql2
- dotenv
- cors
- body-parser
- Joi
- morgan
- nodemon

## Folder Structure

```text
school-management-api/
├── config/
│   └── db.js
├── controllers/
│   └── schoolController.js
├── middleware/
│   └── errorMiddleware.js
├── routes/
│   └── schoolRoutes.js
├── utils/
│   └── distanceCalculator.js
├── .env.example
├── database.sql
├── package.json
├── postman_collection.json
├── railway.json
├── README.md
├── render.yaml
└── server.js
```

## Installation

```bash
cd D:\node_intern
npm install
copy .env.example .env
```

Update `.env` with your MySQL credentials:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=school_management
CORS_ORIGIN=*
```

## SQL Setup

Run the SQL file in MySQL Workbench, phpMyAdmin, or terminal:

```bash
mysql -u root -p < database.sql
```

Manual SQL:

```sql
CREATE DATABASE IF NOT EXISTS school_management;

USE school_management;

CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500) NOT NULL,
  latitude FLOAT NOT NULL,
  longitude FLOAT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_school_coordinates (latitude, longitude)
);
```

## Run Project

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Health check:

```bash
curl http://localhost:5000/health
```

## API Documentation

Base URL:

```text
http://localhost:5000
```

### Health Check

```http
GET /health
```

Response:

```json
{
  "success": true,
  "message": "School Management API is running",
  "timestamp": "2026-05-11T10:00:00.000Z"
}
```

### Add School

```http
POST /addSchool
Content-Type: application/json
```

Request:

```json
{
  "name": "ABC Public School",
  "address": "Chennai",
  "latitude": 13.0827,
  "longitude": 80.2707
}
```

Success response:

```json
{
  "success": true,
  "message": "School added successfully"
}
```

Validation error response:

```json
{
  "success": false,
  "message": "\"latitude\" must be less than or equal to 90"
}
```

### List Schools by Proximity

```http
GET /listSchools?latitude=13.0827&longitude=80.2707
```

Success response:

```json
{
  "success": true,
  "schools": [
    {
      "id": 1,
      "name": "ABC Public School",
      "address": "Chennai",
      "latitude": 13.0827,
      "longitude": 80.2707,
      "distance": "0.0 km",
      "distanceValueKm": 0
    }
  ]
}
```

## Sample API Test Requests

Add school:

```bash
curl -X POST http://localhost:5000/addSchool ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"ABC Public School\",\"address\":\"Chennai\",\"latitude\":13.0827,\"longitude\":80.2707}"
```

List schools:

```bash
curl "http://localhost:5000/listSchools?latitude=13.0827&longitude=80.2707"
```

Invalid coordinates:

```bash
curl "http://localhost:5000/listSchools?latitude=100&longitude=80.2707"
```

## Postman Collection

1. Open Postman.
2. Click **Import**.
3. Select `postman_collection.json`.
4. Ensure the `baseUrl` collection variable is set to `http://localhost:5000`.
5. Run `Health Check`, `Add School`, and `List Schools by Proximity`.

## Deployment: Render

1. Push this project to GitHub.
2. Create a MySQL database using a managed provider such as Railway, PlanetScale, Aiven, or any hosted MySQL service.
3. Import `database.sql` into the hosted MySQL database.
4. In Render, create a new **Web Service** from the GitHub repository.
5. Use these commands:

```text
Build Command: npm install
Start Command: npm start
```

6. Add environment variables in Render:

```text
NODE_ENV=production
PORT=5000
DB_HOST=<your-mysql-host>
DB_PORT=3306
DB_USER=<your-mysql-user>
DB_PASSWORD=<your-mysql-password>
DB_NAME=school_management
CORS_ORIGIN=*
```

The included `render.yaml` can also be used as a Render Blueprint.

## Deployment: Railway

1. Push this project to GitHub.
2. Create a new Railway project.
3. Add a MySQL database service.
4. Import `database.sql` into the Railway MySQL database.
5. Add this API service from your GitHub repository.
6. Set environment variables from Railway's MySQL service:

```text
NODE_ENV=production
PORT=5000
DB_HOST=<MYSQLHOST>
DB_PORT=<MYSQLPORT>
DB_USER=<MYSQLUSER>
DB_PASSWORD=<MYSQLPASSWORD>
DB_NAME=school_management
CORS_ORIGIN=*
```

7. Railway will use `npm start`. The included `railway.json` sets the production start command.

## API Testing Checklist

- `GET /health` returns `200`
- `POST /addSchool` rejects missing or empty fields with `400`
- `POST /addSchool` rejects invalid latitude or longitude with `400`
- `POST /addSchool` inserts valid schools with `201`
- `GET /listSchools` rejects missing or invalid query coordinates with `400`
- `GET /listSchools` returns schools sorted by nearest distance first

## Notes

- Latitude must be between `-90` and `90`.
- Longitude must be between `-180` and `180`.
- Distance is calculated in kilometers using the Haversine Formula.
- `distanceValueKm` is included for clients that need a numeric value for sorting or UI display.
