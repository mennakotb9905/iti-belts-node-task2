# Products CRUD API (ITI Node.js Task)

A RESTful API built with **Node.js** and **Express.js** to perform CRUD operations on products. The database is a local JSON file (`data/data.json`).

---

## 📁 Project Structure

```text
├── controllers/
│   └── productController.js  # Request handlers and business logic
├── data/
│   └── data.json             # Local database (JSON file)
├── middlewares/
│   └── logger.js             # Custom request logger middleware
├── models/
│   └── product.js            # Product Class Model
├── routers/
│   └── productRouter.js      # API routes definitions
├── .gitignore                # Ignored files (node_modules, etc.)
├── app.js                    # Express app configuration & middlewares
├── package.json              # Project dependencies & scripts
├── products_api.postman_collection.json # Exported Postman Collection
└── server.js                 # Entry point to run the server
```

---

## 🛠️ Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```
   The server will start running at `http://localhost:3000`.

---

## 📡 API Endpoints

| HTTP Method | Endpoint | Description | Request Body Example |
|---|---|---|---|
| **GET** | `/products` | Retrieves all products | N/A |
| **GET** | `/products/:id` | Retrieves a single product by ID | N/A |
| **POST** | `/products` | Creates a new product | `{"name": "Smartwatch", "price": 4500, "category": "Electronics"}` |
| **PUT** | `/products/:id` | Updates an existing product | `{"price": 4800}` (or name, category) |
| **DELETE** | `/products/:id` | Deletes a product by ID | N/A |

---

## 📮 Postman Collection

This repository includes the Postman collection file: **`products_api.postman_collection.json`**.

### How to use it:
1. Open **Postman**.
2. Click the **Import** button in the top-left corner.
3. Select the file `products_api.postman_collection.json` from this project folder.
4. The collection uses a local variable `{{baseUrl}}` pre-configured to `http://localhost:3000`.
5. You can now run all the pre-configured requests (`GET`, `POST`, `PUT`, `DELETE`) with testing scenarios.
