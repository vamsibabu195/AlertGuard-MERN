# AlertGuard – MERN Stack Alert Monitoring and Incident Management System

## 1. Project Overview

**AlertGuard** is a MERN stack-based alert monitoring and incident management application designed to help developers monitor application alerts, track incidents, and manage incident resolution through a centralized dashboard.

The application provides authentication, alert monitoring, incident management, and analytics features. It helps development teams identify application errors, monitor system activities, and efficiently manage incidents.

## 2. Features and Functionality

### Authentication
- User login with email and password.
- JWT-based authentication.
- Protected API routes.
- Role-based access control.

### Alert Monitoring
- View application alerts.
- Monitor alert details and severity.
- Generate unique fingerprints for identifying similar alerts.
- Track alert information such as service, environment, and error details.

### Incident Management
- View all incidents.
- View individual incident details.
- Update incident status.
- Resolve incidents.
- Delete incidents.
- Track incident information and status.

### Dashboard and Analytics
- Display total alerts and incidents.
- Monitor open and resolved incidents.
- View incident statistics.
- Access centralized monitoring information.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcrypt / bcryptjs (as configured) |
| API Testing | Postman |
| Development Tools | VS Code, Git, GitHub |
| AI Development Assistance | Code0 |

## 4. Application Architecture

AlertGuard follows a three-tier MERN stack architecture.

### Architecture Overview

```text
             USER
               |
               v
       REACT FRONTEND
        (User Interface)
               |
               v
       EXPRESS REST APIs
               |
        ----------------
        |              |
        v              v
   MIDDLEWARE     CONTROLLERS
   Authentication  Business Logic
   Authorization        |
                        v
                   MONGOOSE
                        |
                        v
                    MONGODB
                    DATABASE
```

### Project Folder Structure

```text
AlertGuard/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── alertController.js
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   └── incidentController.js
│   │
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   ├── errorHandler.js
│   │   ├── roleMiddleware.js
│   │   └── validateObjectId.js
│   │
│   ├── models/
│   │   ├── Alert.js
│   │   ├── Incident.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── alertRoutes.js
│   │   ├── authRoutes.js
│   │   ├── dashboardRoutes.js
│   │   └── incidentRoutes.js
│   │
│   ├── utils/
│   ├── validators/
│   ├── config/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── Alerts.jsx
│   │   ├── Analytics.jsx
│   │   ├── Incidents.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 5. Setup and Installation

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git
- VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/vamsibabu195/AlertGuard-MERN.git
```

Navigate into the project:

```bash
cd AlertGuard-MERN
```

### Step 2: Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder.

Configure the required environment variables according to `.env.example`.

Example:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use your actual environment variable names from the backend configuration.

### Step 3: Frontend Setup

Open another Terminal window and navigate to the frontend folder:

```bash
cd AlertGuard-MERN/frontend
```

Install dependencies:

```bash
npm install
```

## 6. Running the Application

### Start the Backend Server

From the backend directory:

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:5001
```

### Start the Frontend Application

From the frontend directory:

```bash
npm run dev
```

Vite will display the frontend URL in the Terminal. Usually:

```text
http://localhost:5173
```

Open the displayed URL in your browser.

### Application Workflow

1. Open the AlertGuard application.
2. Log in using valid user credentials.
3. Access the dashboard.
4. View application alerts.
5. Navigate to the incidents section.
6. View and manage incident details.
7. Update incident status or resolve incidents.
8. Monitor application statistics through analytics.

## 7. Screenshots and Demonstration

The following screenshots can be added to demonstrate the application's functionality.

Create a folder named `screenshots` in the project root and add your actual application screenshots.
![image alt](https://github.com/vamsibabu195/AlertGuard-MERN/blob/5910cba9477bf26508dab9b33e4e46de81227524/s7.png)
![image alt](https://github.com/vamsibabu195/AlertGuard-MERN/blob/46d2a5c065c94d530179816f380ddb85667c37d9/a2.png)
![image alt](https://github.com/vamsibabu195/AlertGuard-MERN/blob/a2559e5a2299e23c5c76caf05e44932dde620d87/s3.png)
![image alt](https://github.com/vamsibabu195/AlertGuard-MERN/blob/4b53283c9555e5611ecfa7c5b2ba4016aab75a27/s4.png)
![image alt](https://github.com/vamsibabu195/AlertGuard-MERN/blob/658881c81a82e75c26c777574e0b461a456a12f3/s5.png)
![image alt](https://github.com/vamsibabu195/AlertGuard-MERN/blob/1dd2cc4dae6cc426e9ca3a63dae7dedfb95bb21a/s6.png)


## 8. AI Development Experience – Code0

During the development of AlertGuard, I used **Code0 as an AI-powered development assistant** to support implementation, debugging, code improvement, and understanding of the MERN stack architecture.

Code0 helped accelerate development by providing coding suggestions, identifying errors, and assisting with frontend and backend implementation.

The development process involved reviewing AI-generated suggestions, modifying code where required, and testing the application to verify the functionality.

## 9. Specific Tasks Performed Using Code0

The following are examples of development tasks supported by Code0 during the project:

1. **Backend API Development:** Assisted with implementing Express.js routes and controller logic for alerts, incidents, authentication, and dashboard statistics.

2. **Authentication and Authorization:** Assisted with JWT authentication, protected routes, authentication middleware, and role-based access control.

3. **Alert Fingerprinting:** Assisted with implementing a SHA-256-based fingerprinting mechanism to identify similar application alerts.

4. **Incident Management:** Assisted with implementing incident operations, including retrieving incident details, updating status, resolving incidents, and deleting incidents.

5. **Frontend Development and Debugging:** Assisted with React component development, API integration, login page styling, dashboard functionality, and resolving frontend errors.

### Learning Experience

Using Code0 helped me understand how AI-assisted development can improve productivity and support problem-solving.

I also gained practical experience in:

- Building REST APIs using Node.js and Express.js.
- Connecting React applications with backend APIs.
- Working with MongoDB and Mongoose.
- Implementing authentication and authorization.
- Debugging and testing full-stack applications.
- Organizing a project using a modular architecture.

AI suggestions were reviewed and tested during development to ensure the application worked as expected.

## 10. Future Enhancements

- Real-time alert notifications.
- Advanced analytics and reporting.
- Email notifications for critical incidents.
- Improved incident filtering and search.
- Deployment to cloud hosting platforms.

## 11. Author

**Project:** AlertGuard – MERN Stack Alert Monitoring and Incident Management System

**GitHub Repository:**  
https://github.com/vamsibabu195/AlertGuard-MERN

---

*Developed as a full-stack MERN application with AI-assisted development using Code0.*
