# 🚀 Full-Stack Authentication System (Laravel & React)
A modern, secure, and scalable Full-Stack application featuring a Laravel 9 REST API and a React 18 frontend. This project demonstrates industry-standard authentication patterns using Laravel Sanctum and Redux Toolkit.

# 🛠️ Technical Stack
    # Backend (The API)
        Framework: Laravel 9
        
        Authentication: Laravel Sanctum (Token-based)
        
        Language: PHP 8+
        
        Database: Structured for MySQL/PostgreSQL compatibility.
        
        Tools: Artisan CLI, Composer.

    # Frontend (The UI)
        Library: React 18
        
        State Management: Redux Toolkit (RTK) & React-Redux.
        
        UI Framework: Material UI (MUI) v5.
        
        Form Handling: Formik with Yup validation.
        
        API Client: Axios for asynchronous HTTP requests.

   ✨ Key Features
        Secure Auth Flow: Complete Registration, Login, and Logout functionality.
        
        Protected Routes: Frontend routes and Backend endpoints are guarded by Sanctum middleware.
        
        User Dashboard: Fetches and displays authenticated user data (/loggeduser).
        
        Account Security: Built-in feature to change user passwords securely.
        
        State Persistence: Redux manages the global authentication state across the application.
        
        Responsive Design: Fully adaptive UI built with Material UI's grid system.    

    ├── backend-laravel/      # Laravel 9 API source code
│   ├── app/Http/Controllers/UserController.php
│   └── routes/api.php    # API Endpoints
└── frontend-react/       # React 18 Application
    ├── src/redux/        # Store and Slices
    └── src/components/   # MUI Components

    ⚙️ Installation & Setup
            1. Backend Setup
                Navigate to the backend folder: cd backend
                
                Install dependencies: composer install
                
                Setup Environment: cp .env.example .env
                
                Generate Key: php artisan key:generate
                
                Run Migrations: php artisan migrate
                
                Start Server: php artisan serve

            2. Frontend Setup
                Navigate to the frontend folder: cd frontend
                
                Install dependencies: npm install
                
                Start Development Server: npm start


      Developed by CheSubhro          
