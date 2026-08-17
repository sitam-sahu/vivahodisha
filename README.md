# VivahOdisha 💍

### A Modern Wedding Planning Platform for Odisha

VivahOdisha is a full-stack web application designed to simplify the wedding planning process by providing a centralized platform for exploring wedding venues and managing wedding-related services and bookings.

The project combines a modern React.js frontend with a Spring Boot backend and MySQL database, with secure authentication and RESTful API architecture.

---

## 📌 Project Overview

Planning a wedding often involves managing multiple services, vendors, venues, and bookings separately. VivahOdisha aims to bring these requirements together into a single, organized platform.

The platform is designed around the idea of combining **Odisha's rich wedding traditions with modern technology** to provide a convenient and structured wedding planning experience.

---

## ✨ Key Features

### 🔐 Authentication & Security

* User registration and login
* JWT-based authentication
* BCrypt password hashing
* Protected backend endpoints
* Secure user-specific operations

### 💒 Wedding Planning

* Wedding planning interface
* Wedding information management
* Service discovery
* Wedding-related categories

### 🏛️ Venue Management

* Wedding venue exploration
* Venue listing interface
* Venue search functionality
* Venue-related information

### 📅 Booking Management

* Wedding service booking
* Booking management
* Booking history
* User-specific booking information

### 👤 User Profile

* User profile interface
* User-specific information
* Protected profile functionality

### 🎨 Modern UI

* Responsive design
* Modern wedding-themed interface
* Burgundy and gold visual theme
* Responsive layouts
* Reusable React components

---

## 🛠️ Technology Stack

### Frontend

| Technology        | Purpose                |
| ----------------- | ---------------------- |
| React.js          | User interface         |
| JavaScript (ES6+) | Application logic      |
| Tailwind CSS      | Styling                |
| React Router      | Client-side routing    |
| Axios             | HTTP/API communication |
| React Icons       | UI icons               |
| Vite              | Frontend build tool    |

### Backend

| Technology      | Purpose                         |
| --------------- | ------------------------------- |
| Java            | Backend programming language    |
| Spring Boot     | Backend framework               |
| Spring Security | Application security            |
| JWT             | Authentication                  |
| Hibernate       | ORM                             |
| JPA             | Data persistence                |
| REST APIs       | Client-server communication     |
| Maven           | Dependency and build management |

### Database

| Technology      | Purpose             |
| --------------- | ------------------- |
| MySQL           | Relational database |
| MySQL Workbench | Database management |

### Development Tools

* Visual Studio Code
* Eclipse IDE
* Postman
* Git
* GitHub

---

## 🏗️ Architecture

```text
                    VivahOdisha
                         │
          ┌──────────────┴──────────────┐
          │                             │
      Frontend                       Backend
          │                             │
      React.js                     Spring Boot
          │                             │
      Axios                         REST APIs
          │                             │
          └──────────────┬──────────────┘
                         │
                    Hibernate/JPA
                         │
                         ▼
                      MySQL
```

---

## 📂 Project Structure

```text
vivahodisha/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── ...
│
├── Backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── ...
│   │       └── resources/
│   │           └── application.properties
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
└── README.md
```

---

## 🔐 Authentication Flow

VivahOdisha uses JWT-based authentication to secure protected resources.

```text
User
 │
 ▼
Register / Login
 │
 ▼
Spring Boot Authentication API
 │
 ▼
Authentication
 │
 ▼
JWT Token
 │
 ▼
Authenticated Requests
 │
 ▼
Protected Backend Resources
```

Passwords are hashed using BCrypt before being stored in the database.

---

## 🔄 Backend Architecture

The backend follows a layered architecture:

```text
Controller
    │
    ▼
Service
    │
    ▼
Repository
    │
    ▼
Hibernate / JPA
    │
    ▼
MySQL
```

### Backend Components

* **Controller** — Handles HTTP requests and responses
* **Service** — Contains business logic
* **Repository** — Handles database operations
* **Entity** — Represents database tables
* **DTO** — Transfers structured data between layers
* **Security** — Handles authentication and authorization
* **Exception Handling** — Handles application errors

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* Java 21 or later
* Node.js
* npm
* MySQL
* Maven
* Git

---

## 💻 Frontend Setup

Navigate to the frontend directory:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

---

## ☕ Backend Setup

Navigate to the backend directory:

```bash
cd Backend
```

### Configure MySQL

Create the database:

```sql
CREATE DATABASE vivahodisha;
```

Configure the database connection in:

```text
src/main/resources/application.properties
```

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/vivahodisha
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

> **Security Note:** Do not expose production database credentials, API keys, JWT secrets, or other sensitive information in a public repository.

### Run the Backend

Using Maven Wrapper on Windows:

```bash
mvnw.cmd spring-boot:run
```

Or run the Spring Boot application directly from Eclipse.

The backend normally runs at:

```text
http://localhost:8080
```

---

## 🧪 API Testing

The backend REST APIs can be tested using **Postman**.

The API architecture includes functionality for:

```text
Authentication
├── Register
└── Login

Wedding
├── Create
├── Read
├── Update
└── Delete

Booking
├── Create
├── Read
└── Manage

User
└── Profile
```

---

## 📋 Main Application Modules

| Module          | Description                        |
| --------------- | ---------------------------------- |
| Home            | Introduction and platform overview |
| About           | Platform story, mission and values |
| Authentication  | Registration and login             |
| Wedding Venues  | Explore wedding venues             |
| Services        | Explore wedding-related services   |
| Booking         | Manage service bookings            |
| Booking History | View previous bookings             |
| Profile         | Manage user information            |

---

## 🎯 Project Objectives

The main objectives of VivahOdisha are:

* Simplify the wedding planning process
* Centralize wedding-related services
* Make venue discovery easier
* Provide secure user authentication
* Manage wedding-related bookings
* Provide a responsive and user-friendly experience
* Use modern full-stack development practices

---

## 🔮 Future Enhancements

Planned improvements include:

* Online payment integration
* Advanced venue filtering
* Vendor management
* Real-time booking availability
* Wedding budget planner
* Wedding checklist
* Notification system
* Admin dashboard
* Cloud deployment
* Image and document storage
* Mobile application

---

## 📸 Screenshots

Screenshots of the application will be added here as the project documentation is expanded.

---

## 👨‍💻 Developer

### Sitam Kumar Sahu

**B.Tech — Computer Science and Engineering**

**Java Full Stack Developer**

### Technical Skills

```text
Java
Spring Boot
Hibernate & JPA
REST APIs
React.js
JavaScript
HTML5
CSS3
Tailwind CSS
MySQL
Git & GitHub
```

### Connect

* **GitHub:** https://github.com/sitam-sahu
* **VivahOdisha Repository:** https://github.com/sitam-sahu/vivahodisha
* **LinkedIn:** https://www.linkedin.com/in/sitam-kumar-sahu-b80567259/

---

## 📄 License

This project is currently developed as a personal portfolio and learning project.

---

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub.

---

**VivahOdisha — Bringing traditional Odisha weddings together with modern technology.**
