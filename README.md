# Learner Management API

A robust RESTful API built with Node.js, Express, and MongoDB Atlas to manage learner data. This project includes full CRUD functionalities with strict input validation, proper HTTP status codes, and error handling. You can test these endpoints seamlessly using Postman.

## 🚀 Features

* **Full CRUD:** Create, Read, Update, and Delete learner profiles.
* **Data Validation:** Strict checks for missing or empty fields before database entry.
* **Cloud Database:** Integrated with MongoDB Atlas for secure cloud data storage.
* **API Testing Ready:** Fully compatible with Postman for endpoint validation.
* **Environment Configuration:** Secure database URI and port management using `.env`.

---

## 🛠️ Tech Stack

* **Runtime Environment:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB Atlas (Cloud)
* **ODM (Object Document Mapper):** Mongoose
* **API Testing Tool:** Postman
* **Development Tool:** Nodemon (for auto-restarting the server)

---

## 📋 Prerequisites

Before running this project, ensure you have the following ready:
* [Node.js](https://nodejs.org/) installed (v14+ recommended)
* A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account and a cluster created
* [Postman](https://www.postman.com/downloads/) desktop app installed for API testing

---

📁 Project Structure

rest_api_mongoose/
├── config/
│   └── db.js                  # MongoDB Atlas connection configuration
├── controllers/
│   └── learner.controller.js  # API request handler logics
├── models/
│   └── learners.model.js      # Mongoose Schema & Model definition
├── routes/
│   └── learner.routes.js      # Express API routes routing to controllers
├── .env                       # Environment variables (secret)
├── main.js                    # Entry point of the server (App initialization)
├── package.json               # Project metadata and dependencies
└── README.md                  # Project documentation

