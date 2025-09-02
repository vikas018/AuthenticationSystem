# Authentication System

This project is an authentication system built with React for the frontend and Express for the backend. It provides user registration and login functionalities.

## Project Structure

```
AuthenticationSystem
├── backend
│   ├── src
│   │   ├── app.js          # Entry point for the backend application
│   │   ├── routes
│   │   │   └── auth.js     # Authentication routes
│   │   └── controllers
│   │       └── authController.js # Business logic for authentication
│   ├── package.json        # Backend dependencies and scripts
│   └── README.md           # Backend documentation
├── frontend
│   ├── src
│   │   ├── App.js          # Main component of the React application
│   │   ├── components
│   │   │   └── AuthForm.js  # Authentication form component
│   │   └── theme
│   │       └── muiTheme.js  # Custom Material-UI theme
│   ├── package.json        # Frontend dependencies and scripts
│   └── README.md           # Frontend documentation
└── README.md               # Overall project documentation
```

## Getting Started

### Prerequisites

- Node.js
- npm or yarn

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd AuthenticationSystem
   ```

2. Install backend dependencies:

   ```
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```
   cd frontend
   npm install
   ```

### Running the Application

1. Start the backend server:

   ```
   cd backend
   npm start
   ```

2. Start the frontend application:
   ```
   cd frontend
   npm start
   ```

### API Endpoints

- **POST /api/auth/register**: Register a new user
- **POST /api/auth/login**: Log in an existing user

### Usage

Access the frontend application at `http://localhost:3000` after starting the server. Use the authentication form to register or log in.

## License

This project is licensed under the MIT License.
