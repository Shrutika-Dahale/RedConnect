# 🩸 RedConnect

**Turning communities into life-saving networks through instant blood donor connection.**

---

## 🌐 Live Demo
👉 https://red-connect-seven.vercel.app/

## 💻 GitHub Repository
👉 https://github.com/Shrutika-Dahale/RedConnect

---

## 📸 Project Preview
<div style="display: flex; gap: 10px;">
<img src="https://github.com/user-attachments/assets/78dfbac6-0a0e-4a7e-ac5a-82c9a9a0e8a4" width="300" height="300" />  
<img src="https://github.com/user-attachments/assets/d32e9a76-fde7-48b8-b995-46b171145fcf" width="300" height="300" /> 
<img src="https://github.com/user-attachments/assets/e8fe1052-1a38-4046-b496-a1c34d6ec8c7" width="300" height="300" />

---

## 🚀 Overview

**RedConnect** is a real-time blood donor connectivity platform that helps patients quickly find available donors based on **blood group and city**.

It leverages **Firebase Authentication** and **Cloud Firestore** to enable secure user management and real-time donor discovery, ensuring fast response during emergencies.

---

## 🎯 Problem Statement

In emergency situations, finding blood donors is difficult due to:

- Lack of centralized donor information  
- Dependence on social networks and contacts  
- Delays in communication during critical time  
- Difficulty matching blood group + location in real time  

---

## 💡 Solution

RedConnect solves this by creating a **centralized real-time donor discovery system** where:

- Users can register as blood donors  
- Patients can search donors by blood group and city  
- Data updates instantly using Firebase  
- Donor contact information is directly accessible  

---

## ✨ Features

- 🔐 Firebase Authentication (Signup / Login)  
- 🩸 Donor registration system including:
  - Name  
  - Blood group  
  - City  
  - Contact details  
- 🔍 Real-time donor search by blood group + city  
- 📡 Live updates using Firestore listeners  
- 📱 Responsive UI for mobile and desktop  
- 📞 Direct donor contact (call / copy details)  
- ⚡ Instant data synchronization without refresh  

---

## 🧱 Tech Stack

### Frontend
- React.js

### Backend / Database
- Firebase

### Services Used
- Firebase Authentication  
- Cloud Firestore (Real-time Database)  

---

## 🏗️ System Architecture
User (Donor / Patient)
↓
React Frontend
↓
Firebase Authentication
↓
Cloud Firestore Database
↓
Real-time Listener (onSnapshot)
↓
Live UI Updates (Instant Search Results)

---

## 🔄 Core Modules

### 1. Authentication Module
- Secure login and signup using Firebase Authentication  
- Ensures only valid users access the platform  

### 2. Donor Registration Module
Stores donor details:
- Name  
- Blood group  
- City  
- Contact info  
- Saved in Firestore  

### 3. Search Module
- Search donors by:
  - Blood group  
  - City  
- Real-time filtering using Firestore queries  

### 4. Contact Module
- Directly contact donors via phone  
- Copy contact details easily  

---

## ⚡ Real-Time Mechanism

RedConnect uses Firestore’s real-time capabilities:

- `onSnapshot()` listens to database changes  
- Any update in donor data is instantly reflected in UI  
- No page refresh required  

---

## 🧠 Key Learnings

- Firebase Authentication & Firestore integration  
- Real-time application design  
- Frontend state synchronization with backend  
- Emergency-focused system design  
- Efficient structured data handling  

---

## 📈 Future Improvements

- 📍 GPS-based donor matching  
- 🔔 Emergency notification system  
- 🧑‍⚕️ Donor verification system  
- 📊 Admin dashboard  
- 🤖 Smart donor recommendation system  
- 📱 Push notifications for nearby donors  

---

## 🧠 What This Project Demonstrates

- Full-stack development using Firebase ecosystem  
- Real-time application architecture without custom backend  
- Event-driven UI updates using Firestore  
- Healthcare-focused database design  
- Strong product thinking for real-world impact  

---

## 👨‍💻 Owner

- **Shrutika Dahale** — Frontend, Firebase integration, architecture  
---

