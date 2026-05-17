# Online Doctor Appointment Booking System Frontend (React + Vite)

## Overview

This project is the frontend interface for the Online Doctor Appointment Booking System.

The frontend is built using React + Vite to provide an interactive user interface for patients and doctors.


## Main Functionalities

Patient Registration & Login
Doctor Login
Doctor Search
Appointment Booking
Appointment Management
Prescription Viewing
Session Handling

The frontend communicates with the Flask backend API using Axios.


## Tech Stack

React.js
Vite
React Router DOM
Axios
CSS
Flask Session Authentication



## Project Structure

```
frontend/
│
├── public/                 # Static files
│
├── src/
│   ├── components/         # Reusable UI components
│   ├── pages/              # Application pages
│   ├── services/           # API handling using Axios
│   ├── styles/             # CSS files
│   ├── App.jsx             # Main app component
│   └── main.jsx            # React entry point
│
├── package.json            # Project dependencies
└── README.md               # Project documentation

```

## Features

### Patient Module

Create account
Login securely
Search doctors by specialization
Book appointments
View appointment details
Access prescriptions

### Doctor Module

Doctor authentication
Manage availability
View patient appointments
Confirm or cancel appointments
Add prescriptions

### Backend Integration

Frontend connects with Flask APIs using Axios.

Example:

axios.get("http://localhost:5000/api/doctors/search")


Testing between devices on same WiFi

Local development


---


## Installation

1️. Clone Repository
    git clone <your-repository-link>

2️. Open Frontend Folder
    cd frontend

3️. Install Packages
    npm install

4️. Start Development Server
    npm run dev


---

## Session Support

### Axios configuration:
    axios.defaults.withCredentials = true;

This enables:
    Session persistence
    Protected routes
    User authentication handling

---


## API Base URL
const BASE_URL = "http://localhost:5000";


---

# Online Doctor Appointment Booking System Backend (Flask + MySQL)

## Overview

This project is a Flask-based backend API for managing a Online Doctor Appointment Booking System including:

Patients
Doctors
Appointments
Prescriptions
Authentication & Sessions

It follows a clean layered architecture:

Route → Controller → Service → Model → Database

This architecture improves:

✔ Code organization
✔ Scalability
✔ Maintainability
✔ Real-world backend development practices

---

## Project Structure

``` 

backend/
│
├── app/
│   ├── __init__.py              # Flask App Factory
│   ├── config.py                # App configuration
│   ├── database.py                    # MySQL connection
│   │
│   ├── routes/                  # API Routes
│   │   ├── doctor_routes.py
│   │  
│   ├── controllers/             # Request handling
│   │   ├── doctor_controller.py
│   │   
│   ├── services/                # Business logic & SQL queries
│   │   ├── doctor_service.py
│   │     
│   ├── models/                  # Data models
│   │   ├── doctor_model.py
│
├── .venv                        # Environment variables
├── requirements.txt             # Python dependencies
├── run.py                       # Entry point
└── README.md

```

---


## Entry Point

Application starts from:

run.py

This file:

Creates Flask application
Loads configurations
Registers Blueprints
Starts server

## Setup Instructions

### 1. Clone Project

git clone <your-repository>

cd backend


---


### 2️. Install Dependencies

pip install -r requirements.txt

---

### 3️. Configure Environment Variables

Create .env file:

[mysql]
host=localhost
port=3306
user=admin_db_user
password=Admin@123
database=hospital_db

[app]
debug=True
secret_key=mysecretkey

---

### 4. Run Application

python run.py

Server starts at:

http://localhost:5000


### Database Tables

## User authendication Table

```
CREATE TABLE user_auth(
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) NOT NULL UNIQUE,
    passwd VARCHAR(250) NOT NULL,
    l_role ENUM('user','doctor','admin') NOT NULL,
    l_status ENUM('active','inactive','blocked') DEFAULT 'active',
    create_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    update_date DATETIME DEFAULT CURRENT_TIMESTAMP 
        ON UPDATE CURRENT_TIMESTAMP
);

```

## Patients Table

```

CREATE TABLE Patients(
    p_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    p_name VARCHAR(100) NOT NULL,
    p_gender ENUM('Male','Female','Other'),
    p_phone VARCHAR(15),
    p_dob DATE,
    p_reg_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES user_auth(user_id)
);

```


## Doctors Table

```
CREATE TABLE doctors(
    d_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    d_name VARCHAR(100) NOT NULL,
    d_gender ENUM('Male','Female','Other'),
    d_phone VARCHAR(15) UNIQUE,
    d_field VARCHAR(100) NOT NULL,
    d_qual VARCHAR(100) NOT NULL,
    d_exp INT NOT NULL,
    d_reg_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    d_up_date DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES user_auth(user_id)
);

```


## Doctor Availablility Table

```

CREATE TABLE doc_available(
    a_id INT AUTO_INCREMENT PRIMARY KEY,
    d_id INT NOT NULL,
    d_avail_days VARCHAR(50) NOT NULL,
    d_start_time TIME NOT NULL,
    d_end_time TIME NOT NULL,
    d_consult_fee DECIMAL(10,2) NOT NULL,
    d_status ENUM('Available','Not Available') DEFAULT 'Available',
    da_reg_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    da_up_date DATETIME DEFAULT CURRENT_TIMESTAMP
                ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (d_id) REFERENCES doctors(d_id),
    UNIQUE (d_id, d_avail_days, d_start_time, d_end_time)
);

```

## Appointment Table

```

CREATE TABLE appointment(
    ap_id INT AUTO_INCREMENT PRIMARY KEY,
    d_id INT NOT NULL,
    p_id INT NOT NULL,
    symptoms TEXT,
    p_phone VARCHAR(15) NOT NULL,
    ap_date DATE NOT NULL,
    ap_time VARCHAR(100) NOT NULL,
    status ENUM('Booked','Confirmed','Cancelled','Completed','Prescription added') DEFAULT 'Booked',
    a_reg_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (d_id) REFERENCES doctors(d_id),
    FOREIGN KEY (p_id) REFERENCES Patients(p_id),
    UNIQUE (p_id,d_id,ap_date)
    
);

```

## Prescription Table

```

CREATE TABLE prescription(
    pres_id INT AUTO_INCREMENT PRIMARY KEY,
    ap_id INT NOT NULL,
    p_id INT NOT NULL,
    d_id INT NOT NULL,
    diag VARCHAR(100) NOT NULL,
    medicines TEXT NOT NULL,
    advice TEXT NOT NULL,
    pres_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (ap_id) REFERENCES appointment(ap_id),
    FOREIGN KEY (p_id) REFERENCES patients(p_id),
    FOREIGN KEY (d_id) REFERENCES doctors(d_id)
);

```

---

## API Documentation

Swagger UI is used for testing and documenting Patient CRUD APIs:

- Create Patient (POST)
- Get Patient by ID (GET)
- Get All Patients (GET)
- Update Patient (PUT)
- Delete Patient (DELETE)

---

## API Endpoints

### 1. Patient APIs

## i. Register Patient
    POST /api/add_patient

## ii. Login Patient
    POST /api/loginpage

## iii. Search Doctors
    GET /api/doctors/search

## iv. Book Appointment
    POST /api/addappointment

## v. View Appointment
    GET /api/patient/viewappointment



### 2. Doctor APIs

## i. Register Doctor
    POST /api/add_doctor

## ii. Doctor Login
    POST /api/loginpage

## iii. Doctor Availability
    POST /api/doctors/doctor_availability/add_doc_available
    GET /api/doctor_availability
    PUT /api/doctors/doctor_availability/1
    DELETE /api/doctors/doctor_availability/1

## iv. view appointment
    GET /api/doctor/viewappointment
    PUT /api/doctor/cancelappointment/2
    PUT /api/doctor/confirmappointment/2
    PUT /api/doctor/completeappointment/2    

## v. Add Prescription
    POST /api/doctor/addprescription


### 3. Check Session
    GET /api/check-session


---


## Request Flow (Important for Learning)

When API is called:

1️. Route Layer
  * Matches URL
  * Calls corresponding controller


2️. Controller Layer
  * Reads request data
  * Validates input
  * Sends response


3️. Service Layer
  * Executes business logic
  * Runs SQL queries


4️. Model Layer
  * Structures response data


5️. Database Layer
  * MySQL stores/retrieves data

---

## Authentication System

Uses Flask Session Authentication

## Features
    Separate login for Patients & Doctors
    Session Management
    Protected APIs
    Logout functionality


## Appointment Status Flow

Booked → Confirmed → Add Prescription → Completed
                 ↓
             Cancelled


## Key Design Principles

### Separation of Concerns

    Each layer has one responsibility.

### Reusability


---


## CORS Configuration
CORS(app,
     supports_credentials=True,
     resources={r"/*": {"origins": "*"}})



## Author

Developed by Kalaiselvi M

Frontend: React + Vite  
Backend: Flask  
Database: MySQL