# Authentication System Backend

This is the backend part of the Authentication System project. It is built using Express.js and provides the necessary routes and controllers for user authentication.

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd AuthenticationSystem/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root of the backend directory and add the necessary environment variables, such as database connection strings and secret keys.

4. **Run the application:**
   ```bash
   npm start
   ```

## API Endpoints

### Authentication Routes

- **POST /api/auth/register**
  - Description: Register a new user.
  - Request Body: `{ username, password }`
  - Response: `{ message: "User registered successfully." }`

- **POST /api/auth/login**
  - Description: Log in an existing user.
  - Request Body: `{ username, password }`
  - Response: `{ token: "JWT token" }`

## Folder Structure

- `src/`: Contains the source code for the backend application.
  - `app.js`: Entry point of the application.
  - `routes/`: Contains route definitions.
    - `auth.js`: Authentication routes.
  - `controllers/`: Contains business logic for authentication.
    - `authController.js`: Handles user registration and login logic.

## License

This project is licensed under the MIT License.