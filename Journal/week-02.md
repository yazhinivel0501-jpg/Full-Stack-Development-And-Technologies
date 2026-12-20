# EXPERIMENT 2

**Date: 14 December 2026**

## INSTALLATION OF MERN AND MEAN STACK – ITS PURPOSE AND CONNECTION TO DEVELOPMENT

### 1. AIM

To study and understand the installation, components, purpose, features, and working process of MERN and MEAN technology stacks and their role in full-stack web application development.

### 2. OBJECTIVES

- To understand the concepts of MERN and MEAN stacks.
- To identify the technologies used in both stacks.
- To learn the software installation requirements.
- To understand frontend, backend, and database integration.
- To learn how these technologies communicate with each other.
- To identify the real-time applications of MERN and MEAN stacks.

### 3. INTRODUCTION

MERN and MEAN are popular full-stack development technologies used to create modern, dynamic, and interactive web applications. Both stacks use JavaScript-based technologies to develop the frontend and backend of an application.

They reduce the complexity of web development by providing different tools for designing user interfaces, handling server-side operations, and managing databases.

**MERN Stack:**

MERN stands for:
- **MongoDB:** A NoSQL database used to store application data.
- **Express.js:** A backend framework used to manage routes and requests.
- **React.js:** A JavaScript library used to create interactive user interfaces.
- **Node.js:** A runtime environment used to execute JavaScript on the server.

**MEAN Stack:**

MEAN stands for:
- **MongoDB:** Stores application data.
- **Express.js:** Handles backend operations and API requests.
- **Angular:** A frontend framework used to develop dynamic web applications.
- **Node.js:** Executes JavaScript on the server side.

### 4. DIFFERENCE BETWEEN MERN AND MEAN STACK

| MERN Stack | MEAN Stack |
|---|---|
| Uses React.js. | Uses Angular. |
| React is a JavaScript library. | Angular is a frontend framework. |
| Uses component-based UI development. | Uses a structured framework for application development. |
| Suitable for flexible user interface development. | Suitable for structured and large-scale applications. |

### 5. SOFTWARE AND HARDWARE REQUIREMENTS

**Software Requirements:**
- Node.js
- npm (Node Package Manager)
- Visual Studio Code
- MongoDB Community Server or MongoDB Atlas
- Google Chrome or any web browser
- Angular CLI for MEAN development
- Internet connection

**Hardware Requirements:**
- Computer or laptop
- Minimum 4 GB RAM recommended
- Sufficient storage space
- Internet connectivity

### 6. INSTALLATION PROCEDURE

**Step 1: Install Node.js**

1. Visit the official website: https://nodejs.org/
2. Download the suitable version.
3. Run the installer and complete the installation.
4. Open the terminal and verify the installation.

Commands:

```bash
node -v
npm -v
```

These commands display the installed Node.js and npm versions.

**Step 2: Install Visual Studio Code**

1. Visit https://code.visualstudio.com/
2. Download Visual Studio Code.
3. Install and open the application.
4. Create a folder for the project.

Visual Studio Code is used to write, edit, and manage application code.

**Step 3: Create a MERN Project**

Open the VS Code terminal and execute:

```bash
npm create vite@latest mern-project -- --template react
cd mern-project
npm install
npm run dev
```

This creates a React frontend project using Vite and starts the development server.

**Step 4: Install Backend Packages for MERN**

```bash
npm install express mongodb
```

Express is used to develop backend routes, while the MongoDB driver helps the application communicate with the database.

**Step 5: Create a MEAN Project**

Install Angular CLI using:

```bash
npm install -g @angular/cli
```

Create a new Angular project:

```bash
ng new mean-project
cd mean-project
ng serve
```

The Angular development server runs the frontend application locally.

**Step 6: Install Backend Packages for MEAN**

```bash
npm install express mongodb
```

These packages help build the backend and connect the application to MongoDB.

### 7. PURPOSE AND IMPORTANCE OF MERN AND MEAN STACK

1. **Full-Stack Development:** Helps developers build both frontend and backend applications.
2. **Database Management:** MongoDB stores and manages application information.
3. **User Interface Development:** React and Angular help create interactive web pages.
4. **Server-Side Processing:** Node.js and Express.js handle requests and application logic.
5. **Code Reusability:** Components and modules help reduce repeated code.
6. **API Integration:** Helps frontend and backend communicate through APIs.
7. **Easy Maintenance:** Organised application structures make updates and debugging easier.
8. **Faster Development:** Provides commonly used tools and frameworks for building applications.

### 8. CONNECTION TO FULL-STACK DEVELOPMENT

MERN and MEAN stacks are directly connected to full-stack development because they provide technologies for all three major layers of a web application.

**1. Frontend Layer**

- React.js is used in MERN.
- Angular is used in MEAN.
- Displays web pages, forms, buttons, and other user interface elements.

**2. Backend Layer**

- Node.js provides the server-side runtime.
- Express.js handles requests, routes, and business logic.
- Processes information received from the frontend.

**3. Database Layer**

- MongoDB stores user details, product information, and other application data.
- Data can be inserted, updated, deleted, and retrieved.

**Working Flow:**

```text
        USER
          |
          v
   FRONTEND LAYER
   React / Angular
          |
          v
       API REQUEST
          |
          v
   BACKEND LAYER
   Node.js + Express.js
          |
          v
    DATABASE LAYER
       MongoDB
          |
          v
     DATABASE RESPONSE
          |
          v
   FRONTEND DISPLAY
```

**Example: Student Management System**

When a student registers in a web application:

1. The student enters details in the registration form.
2. React or Angular collects the information.
3. Express.js receives the request through an API.
4. Node.js processes the application logic.
5. MongoDB stores the student details.
6. The application sends a response and displays the registration status.

### 9. REAL-TIME APPLICATIONS

MERN and MEAN stacks are used in various real-world applications:

- **E-commerce Websites:** Managing products, customers, and orders.
- **Student Management Systems:** Managing student details, attendance, and results.
- **Online Learning Platforms:** Providing courses, lessons, and student accounts.
- **Hospital Management Systems:** Managing patient records and appointments.
- **Social Media Applications:** Managing user profiles, posts, and interactions.
- **Online Booking Systems:** Managing bookings, customer details, and availability.

### 10. ADVANTAGES

- Uses JavaScript-based technologies across the application.
- Supports dynamic and interactive user interfaces.
- Provides flexible database management.
- Supports API-based communication.
- Encourages reusable components.
- Suitable for developing different types of web applications.

### 11. RESULT

Thus, the installation requirements, components, purpose, features, and working process of MERN and MEAN stacks were studied. Their connection with frontend, backend, and database development was understood successfully.

### 12. CONCLUSION

MERN and MEAN stacks play an important role in modern full-stack web development. They provide the necessary technologies to create, manage, and maintain web applications. By integrating frontend frameworks, backend technologies, and database systems, developers can build efficient, scalable, and interactive applications.
