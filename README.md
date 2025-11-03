<<<<<<< HEAD
# 🚚 MERN Shipment Tracker (Role-Based Access System)

A **Shipment Tracking System** built with the **MERN stack (MongoDB, Express, React, Node.js)**.  
This project allows **Admins and  Clients** to manage and track shipments with secure authentication and role-based access.

---

## 📌 Features
- 🔑 **Authentication & Authorization** using JWT & Context API  
- 👩‍💼 **Role-based access** (Admin, Client)  
- 📦 Add, update, and track shipments  
- 🗺️ Track shipments with **live progress timeline & map view**  
- 🖥️ **Admin Portal** to manage all shipments  
- 📱 Responsive UI with React  

---

## ⚙️ Tech Stack
**Frontend (React.js via Vite):**
- React + Context API  
- CSS   
- Axios  

**Backend (Node + Express):**
- Node.js & Express.js  
- MongoDB + Mongoose  
- JWT for authentication  
 

---

## 📂 Project Structure
/Backend
├── models/ # Shipment & User models
│ └── Shipment.js
├── routes/ # API routes
│ └── Shipments.js
├── server.js # Backend entry point
├── package.json

/Frontend
├── public/
├── src/
│ ├── assets/
│ ├── components/ # Reusable UI components (Header, Login, Map, ProgressTimeline, ShipmentCard, Sidebar)
│ ├── context/ # AuthContext for global state (user & roles)
│ ├── pages/ # Page-level views
│ │ ├── AddShipment.jsx
│ │ ├── AdminPortal.jsx
│ │ ├── ClientPortal.jsx
│ │ ├── Dashboard.jsx
│ │ ├── Logout.jsx
│ │ └── TrackShipment.jsx
│ ├── App.jsx
│ ├── index.css
│ ├── main.jsx
├── vite.config.js

----------
Set up backend
-cd Backend
-npx nodemon server.js
------
set up frontend
-cd Frontend
-npm run dev
--------
Screenshots
<img width="1880" height="902" alt="Screenshot 2025-11-03 180908" src="https://github.com/user-attachments/assets/0e270b95-93de-4add-b9f8-8b7201899320" />
<img width="1877" height="925" alt="Screenshot 2025-11-03 175656" src="https://github.com/user-attachments/assets/57e5dc8c-eb02-4231-b4bc-9e99b4fc5afc" />
<img width="1885" height="930" alt="Screenshot 2025-11-03 175720" src="https://github.com/user-attachments/assets/44405411-0d2c-4c9d-a5ac-55c0c7dd06b3" />
<img width="1856" height="920" alt="Screenshot 2025-11-03 180825" src="https://github.com/user-attachments/assets/9af9453c-4603-4992-a942-7d8494ce3cf8" />
<img width="1865" height="923" alt="Screenshot 2025-11-03 180944" src="https://github.com/user-attachments/assets/75bd196d-82b4-4f10-9ba0-62578240b382" />
<img width="1906" height="935" alt="Screenshot 2025-08-27 170358" src="https://github.com/user-attachments/assets/d3cb1e16-a771-45c2-b1ef-db360fc7c9dd" />
<img width="1870" height="926" alt="Screenshot 2025-08-27 172934" src="https://github.com/user-attachments/assets/95a64e9f-36f9-4e30-aa2f-59d9e6d7ff0e" />
<img width="389" height="313" alt="Screenshot 2025-08-27 170453" src="https://github.com/user-attachments/assets/2811f76b-1b75-488b-8296-afcd0d810d94" />










=======
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
>>>>>>> eae7194 (First Commit)
