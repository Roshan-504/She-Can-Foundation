
-----

# She Can Foundation

## Getting Started

### Prerequisites

  - Node.js (v14 or higher)
  - npm

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Roshan-504/She-Can-Foundation.git
    cd She-Can-Foundation
    ```
2.  **Install backend dependencies and Run:**
    ```bash
    cd backend
    npm install
    npm run dev
    ```
3.  **Open a new terminal Install frontend dependencies and Run:**
    ```bash
    cd She-Can-Foundation
    cd frontend
    npm install
    npm run dev
    ```
Open your browser and navigate to: http://localhost:5173

---

## 📸 Screenshots

### 🔑 Register Page
![Register Page](/screenshots/register.png)

### 🔐 Login Page
![Login Page](/screenshots/login.png)

### 🧑‍💼 Dashboard
![Dashboard](/screenshots/dashboard.png)

### 🧑‍💼 Dashboard
![Leaderboard](/screenshots/leaderboard.png)
---
## Features

### **User Authentication**

  - **Register Page**: A clean, modern registration form with a **confirm password** field for enhanced security. New users are assigned a unique referral code and initial dummy data for their dashboard upon registration.
  - **Login Page**: A simple and secure login form.
  - **JWT Authentication**: Users are authenticated using JSON Web Tokens, ensuring secure access to protected routes.

### **Intern Dashboard**

The dashboard is the central hub for interns, providing a comprehensive overview of their contributions and achievements. It is designed with a high-contrast, on-brand color scheme of red, black, and white.

  - **Personalized Welcome**: Greets the intern by name, creating a personalized experience.
  - **Key Metrics**: Displays vital information in a clear, card-based layout:
      - **Total Donations Raised**: Tracks the financial impact the intern has made.
      - **Unique Referral Code**: A personalized code for the intern to share and track their referrals.
      - **Rewards Unlocked**: Lists the achievement badges earned by the intern.
  - **Progress Tracking**: Features a dynamic progress bar showing the intern's progress toward different contribution milestones (e.g., Bronze, Silver, Gold levels).
  - **Leaderboard**: Ranked display of all interns | Visual indicators for top performers | Donation amounts and rewards count
  - **Interactive Elements**:
      - **Copy to Clipboard**: A quick button to copy the referral code.
      - **Logout**: A visible and accessible button in the header for a secure exit.

## Tech Stack

  - **Frontend**:

      - **React**: A powerful JavaScript library for building the user interface.
      - **Tailwind CSS**: A utility-first CSS framework for rapid and responsive UI development.
      - **Zustand**: A small, fast, and scalable state management solution.
      - **React Router Dom**: For handling client-side routing.
      - **React Hot Toast**: For elegant and responsive notifications.
      - **Lucide react**: For a clean set of icons used throughout the UI.

  - **Backend**:

      - **Node.js & Express**: A fast and minimalist web framework for the server.
      - **Mongoose**: An elegant MongoDB object modeling tool.
      - **bcryptjs**: For securely hashing and salting passwords.
      - **jsonwebtoken**: For creating and verifying JWTs for authentication.

