# 📷 FaceLog Pro (VisionTime)

FaceLog Pro is an intelligent Smart Attendance Management System built with **React + Vite** and the **MERN Stack**. It leverages client-side computer vision to capture and process facial features, enabling seamless, automated attendance tracking for organizations, workplaces, and educational institutions.

---

## ✨ AI Features & Technical Architecture

*   **AI Facial Feature Extraction:** Utilizes advanced neural network models via `face-api.js` to detect human faces in real-time and locate distinctive facial landmarks directly through the web browser.
*   **128-Bit Embedding Vectors:** Converts captured facial structures into highly precise **128-bit float arrays (facial embeddings)**. These standardized arrays compress distinct facial characteristics into quantitative data for fast, reliable processing.
*   **Euclidean Distance AI Matching:** Implements mathematical vector comparisons using the **Euclidean Distance** algorithm. When a user steps in front of the camera, the system computes the spatial distance between the live 128-bit embedding and registered profiles to identify individuals instantly.
*   **Administrative Enrollment:** Designed with an administrative dashboard allowing system administrators or authorized staff members to enroll new users into the system by mapping and binding their unique face profiles securely.
*   **Automated Attendance Tracking:** Streamlines the daily check-in pipeline, allowing staff or students to log their attendance within fractions of a second simply by presenting themselves to the optical sensor.

---

## 🛠️ Tech Stack

*   **Frontend:** React, Vite, Tailwind CSS
*   **Backend:** Node.js, Express.js
*   **Database:** MongoDB
*   **AI Integration:** `face-api.js` (Web-based facial descriptor extraction and model loading)

---

## 🚀 System Pipeline

1.  **Registration Phase (Enrollment):** 
    An administrator or staff member creates a profile for a new user. The system activates the webcam, extracts the face description vector, and saves the resulting `128-bit array` to the MongoDB collection alongside their user information.
2.  **Verification Phase (Attendance):** 
    Users approach the screen to check in. The client-side AI extracts their live 128-bit facial descriptor. The system queries the database, applies the `Euclidean Distance` similarity metric, validates the closest match against an accuracy threshold, and logs the entry timestamp.

---

## 💻 Local Setup & Installation

### Prerequisites
Ensure you have **Node.js** and **NPM** installed on your local environment.

### Installation Steps

1. Clone the repository:
```bash
   git clone [https://github.com/Kixx-10/FaceLogPro.git](https://github.com/Kixx-10/FaceLogPro.git)
   cd FaceLogPro