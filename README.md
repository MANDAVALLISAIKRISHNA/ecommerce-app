Project Title



E-Commerce Web Application (React + Spring Boot)



Project Overview



This project is a simple full-stack web application that provides basic e-commerce functionality similar to Amazon or Flipkart.



It allows users to register, login, view products, and manage their profile. It also includes role-based access control and Google Single Sign-On (SSO).



Features

User Registration and Login using JWT authentication

Google Login using OAuth 2.0 (SSO)

Role-Based Access Control (Admin \& User)

Product Management

Admin can add, update, and delete products

User can only view products

User Profile Management

View profile

Update email



Project Architecture



This project follows a simple client-server architecture:



Frontend (React) → Backend (Spring Boot) → Database (MySQL)



Database Design



Users Table

id

username

password

email

role

Products Table

id

name

description

price



Authentication



JWT is used for authentication

Token is generated after login

Token is stored in browser localStorage

Token is sent with API requests



Roles



Admin

Can add products

Can update products

Can delete products

User

Can only view products



Google SSO



Users can login using Google account

OAuth 2.0 is configured in Spring Boot



Note: To use Google login, configure your own client ID and client secret in application.properties.



Frontend Pages



Login Page

Register Page

Dashboard

Profile Page



Setup Instructions

Backend Setup

Open the backend project in your IDE

Create a MySQL database:



ecommerce\_db



Update application.properties:



spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce\_db

spring.datasource.username=your\_username

spring.datasource.password=your\_password



Run the application



Backend runs on:

http://localhost:8080



Frontend Setup

Open terminal and go to frontend folder



cd ecommerce-frontend



Install dependencies



npm install



Run the application



npm start



Frontend runs on:

http://localhost:3000



API Endpoints



Authentication

POST /auth/register

POST /auth/login

Products

GET /products

POST /products (Admin only)

PUT /products/{id} (Admin only)

DELETE /products/{id} (Admin only)

Profile

GET /user/profile

PUT /user/profile



Test Credentials

Admin



Username: admin

Password: password



User



Username: user

Password: password



Technologies Used



Java

Spring Boot

Spring Security

JWT

React JS

MySQL

HTML, CSS, JavaScript



Notes

Admin user is pre-created in the database

Registered users are assigned ROLE\_USER by default

Sensitive credentials are not included in this repository

Update database and OAuth credentials before running the project



Conclusion



This project demonstrates a basic full-stack application with authentication, role-based access control, and product management. It covers important concepts like JWT, RBAC, and OAuth login in a simple and understandable way.

