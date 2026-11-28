# WorkSphere Backend API - Assessment 02

## Setup & Run
1. Navigate to the backend folder: `cd backend`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. The API will be available at `http://localhost:5000`

## Endpoints Tested
- **GET** `/health` - Health check (Returns 200 OK)
- **GET** `/api/v1/organizations` - Get all organizations (Returns 200 OK)
- **POST** `/api/v1/organizations` - Create an organization
  - Success: Returns `201 Created` with the new organization object.
  - Failure: Returns `400 Bad Request` if the `name` field is missing or not a string.

## Architecture
- **Routes** (`src/routes`): Handles the HTTP endpoints.
- **Controllers** (`src/controllers`): Handles the request logic, validation, and response.
- **Data:** Currently using an in-memory array (`const organizations: Organization[] = []`). This will be replaced with a PostgreSQL database in Assessment 03.