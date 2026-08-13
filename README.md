# 🚘 ClearVIN Reports — Vehicle History & Recall Lookup

**ClearVIN Reports** is an automated vehicle data and safety reporting system. It provides instant U.S. government VIN decoding, checks live recall and safety complaint databases, and includes a secure server-side payment architecture.

---

### ✨ Key Features

* **Instant VIN Decoding:** Instantly fetches factory specifications (make, model, year, trim, engine, plant) directly from the U.S. Department of Transportation's public NHTSA vPIC registry.
* **Safety & Recall Reports:** Queries live NHTSA endpoints to flag open manufacturer recalls and consumer safety complaints filed on record.
* **Client-Side Scanner UI:** Sleek, responsive interface featuring input validation, real-time feedback, and dynamic report rendering.
* **Secure Backend Architecture:** Express.js microservice designed to handle PayPal client credentials safely, capture orders server-side, and prevent client-side payment bypasses.

---

### 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3 (Design Tokens & CSS Animations), Vanilla JavaScript (ES6+)
* **Backend:** Node.js, Express.js, CORS, Dotenv
* **Integrations:** U.S. Government NHTSA REST APIs, PayPal Smart Payment Buttons / Checkout V2 API
