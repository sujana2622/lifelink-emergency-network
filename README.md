# 🩸 LifeLink Emergency & Donation Network

# 🏥 LifeLink – Emergency & Donation Network

**Connecting patients, donors, and healthcare teams through technology.**

🔗 **Live Demo:** https://lifelink-emergency-network.onrender.com/

## 📌 About the Project

LifeLink is a full-stack emergency healthcare coordination platform designed to connect patients with potential blood donors and organize organ donation information.

It integrates Google Gemini AI to generate preliminary blood donor recommendations based on donor availability and location, helping improve emergency coordination.

## ✨ Key Features

- **Patient Management:** Register and manage emergency patient information.
- **Blood Donor Coordination:** Register donors and view potential donor matches.
- **AI-Powered Recommendations:** Uses Google Gemini AI to rank potential blood donor candidates.
- **Organ Donation:** View and manage sample organ donation listings.
- **Emergency Dashboard:** Provides a centralized interface for emergency coordination.
- **Responsive Interface:** Accessible through desktop and mobile browsers.

## 🛠️ Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Node.js, Express.js
- **AI Integration:** Google Gemini API
- **API:** REST APIs
- **Tools:** VS Code, npm, Git, GitHub
- **Deployment:** Render

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sujana2622/lifelink-emergency-network.git
```

### 2. Navigate to the project folder

```bash
cd lifelink-emergency-network
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

### 5. Start the server

```bash
npm start
```

### 6. Open the application

Visit:

http://localhost:3000

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/ai-test` | Test Gemini AI connection |
| POST | `/api/recommend-donors` | Generate AI donor recommendations |

## 🌐 Live Deployment

The application is deployed using Render.

**Live URL:** https://lifelink-emergency-network.onrender.com/

## 🔮 Future Enhancements

- Real-time emergency notifications.
- Secure database integration.
- Location-based donor search.
- Hospital and blood bank integration.
- Improved donor verification workflows.

## ⚠️ Medical Disclaimer

LifeLink is a prototype for emergency coordination and demonstration purposes. AI-generated donor recommendations are preliminary only. Blood group compatibility, donor eligibility, and transfusion suitability must always be verified by qualified medical professionals and hospital blood banks.

## 👩‍💻 Author

**Sujana Deshaipeta**

GitHub: https://github.com/sujana2622

---

⭐ If you find this project useful, consider giving the repository a star!

e chain**

---

*LifeLink © 2025 — Every second counts.*
