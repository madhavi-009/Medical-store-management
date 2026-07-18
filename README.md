# Medical Store Management System

## Backend

This project includes a Spring Boot API with MySQL persistence for medicines, customers, sales, and dashboard statistics.

### Backend structure
- Controller: src/main/java/com/example/medicalstore/controller
- Service: src/main/java/com/example/medicalstore/service
- Repository: src/main/java/com/example/medicalstore/repository
- Entity: src/main/java/com/example/medicalstore/entity

### Run backend
1. Install MySQL and create a database named `medical_store_db`.
2. Update credentials in src/main/resources/application.properties if needed.
3. Run:
   ```bash
   mvn spring-boot:run
   ```
4. The API will be available at http://localhost:8080.

## Frontend

A simple React frontend is included under the frontend folder.

### Run frontend
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Start the app:
   ```bash
   npm start
   ```
3. Open http://localhost:3000.

## Notes
- Tables are created automatically with `spring.jpa.hibernate.ddl-auto=update`.
- CORS is enabled for http://localhost:3000.
