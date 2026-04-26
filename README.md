# pagenation-demo-app
# 🚀 Full Stack Pagination App

A simple and clean **Full Stack Pagination Application** built using **React (Frontend)** and **Node.js + Express (Backend)**.
This project demonstrates **server-side pagination** with a responsive UI displaying products in a grid layout.

---

## 📌 Features

* ✅ Server-side Pagination
* ✅ Responsive Product Grid (3 items per row)
* ✅ Clean UI with modern card design
* ✅ API-based data fetching
* ✅ No data overload (optimized performance)
* ✅ Handles empty state (No Products Found)

---

## 🧩 Tech Stack

### Frontend

* React.js
* CSS (Grid + Responsive Design)
* Axios

### Backend

* Node.js
* Express.js
* CORS

---

## 📁 Project Structure

```
pagination-fullstack/
│
├── server/
│   ├── server.js
│   ├── data.js
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductList.js
│   │   │   ├── Pagination.js
│   │   ├── App.js
│   │   ├── App.css
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```
git clone https://github.com/your-username/pagination-fullstack.git
cd pagination-fullstack
```

---

### 2️⃣ Setup Backend

```
cd server
npm install
node server.js
```

👉 Server will run on: **http://localhost:5000**

---

### 3️⃣ Setup Frontend

```
cd client
npm install
npm start
```

👉 App will run on: **http://localhost:3000**

---

## 🔗 API Endpoint

### Get Paginated Products

```
GET /products?page=1&limit=5
```

### Example Response

```
{
  "total": 100,
  "page": 1,
  "totalPages": 20,
  "data": [
    {
      "id": 1,
      "name": "Product 1",
      "price": 500
    }
  ]
}
```

---

## 🎨 UI Highlights

* Grid layout using CSS Grid
* Hover effects on product cards
* Responsive design:

  * Desktop → 3 items
  * Tablet → 2 items
  * Mobile → 1 item

---

## 💡 How It Works

* Backend sends limited data using **page & limit**
* Frontend fetches data using Axios
* State manages current page
* UI updates dynamically on page change

---

## 🧠 Interview Explanation

> This project uses server-side pagination where only required data is fetched from the backend using query parameters. This improves performance and scalability compared to loading all records at once.

---

## 👩‍💻 Author

**Reddivari Nandana**
Frontend Developer

---

## ⭐ Show Your Support

If you like this project, give it a ⭐ on GitHub!
