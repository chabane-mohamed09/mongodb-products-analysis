# MongoDB Products Catalog Analysis (`store_db.products`)

A hands-on **NoSQL / MongoDB** project demonstrating core CRUD operations, filter operators, dot notation for embedded documents, read modifiers (sorting & pagination), and atomic update operators using **VS Code MongoDB Playground**.

## Project Structure

```
├── products.json                 # Raw JSON dataset (11 product documents)
├── products_queries.mongodb.js   # 10 MongoDB queries ready for VS Code Playground
├── Report.md                     # Full English report with outputs & insights
└── README.md                     # Project overview and setup instructions

```

## Dataset Overview

The `products.json` dataset represents a heterogeneous e-commerce catalog containing:

* **Phones** (`AC3 Phone`, `AC7 Phone`)

* **Accessories** (Chargers and Cases with array-based `type` fields)

* **Warranties & Services** (Plans with deeply nested `limits` objects and `additional_tarriffs` arrays)

## Queries Covered

| \# | Category | Operation / Operator | Description | 
| ----- | ----- | ----- | ----- | 
| **1** | Create (CRUD) | `insertOne()` | Add a new flagship smartphone (`AC9 Pro Phone`) | 
| **2** | Read + Projection | `find(filter, projection)` | List available products (`name`, `price`, `rating`) without `_id` | 
| **3** | Embedded Docs | Dot Notation (`limits.data.n`) | Find service plans with `"unlimited"` data | 
| **4** | Filter Operators | Array matching + `$gte` | Find all accessories priced at `$12` or higher | 
| **5** | Read + Count | `countDocuments()` | Count products rated `4` or higher | 
| **6** | Read Modifiers | `.sort()` + `.limit()` | Retrieve the top 3 highest-rated products | 
| **7** | Pagination | `.sort()` + `.skip()` + `.limit()` | Skip the first 2 items and display the next 3 alphabetically | 
| **8** | Update (CRUD) | `updateOne()` + `$set` | Mark `"AC7 Phone"` as available (`true`) | 
| **9** | Update Operator | `updateMany()` + `$inc` | Increase the price of all `"case"` products by `$2` | 
| **10** | Delete (CRUD) | `deleteMany()` + `$lt` | Remove products with a rating below `2` | 

## How to Run Locally

### 1. Prerequisites

* **MongoDB** (Local server on `mongodb://localhost:27017` or MongoDB Atlas)

* **VS Code** with the **MongoDB for VS Code** extension

* *(Optional)* **MongoDB Compass** for GUI import/export

### 2. Import the Dataset

* **Option A (Compass):** Create database `store_db` and collection `products`, then click **Add Data → Import JSON or CSV file** and select `products.json`.

* **Option B (VS Code Playground):** Run the `insertMany()` script with the contents of `products.json` inside `store_db`.

### 3. Execute Queries in VS Code

1. Connect to `localhost:27017` in the **MongoDB** sidebar.

2. Open `products_queries.mongodb.js`.

3. Select a query (along with `use("store_db");`) and click the **Play (`▷`)** button to view JSON results in the **Playground Results** panel.

## Key Results Summary

* **Initial documents:** 11

* **After Insert (Query 1):** 12

* **Available products (Query 2):** 3 (`AC3 Phone`, `AC3 Case Red`, `AC9 Pro Phone`)

* **Unlimited data plans (Query 3):** 2 (`Core Plan`, `Family Plan`)

* **Cases price updated (Query 9):** 3 documents incremented by `+$2`

* **Final documents after cleanup (Query 10):** 11 (`AC3 Case Green` removed due to rating `1`)

## 
