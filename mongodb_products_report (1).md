# MongoDB Database Analysis Report: `store_db.products`

**Author:** Data Analysis & Database Project  
**Course Reference:** NoSQL & MongoDB (Dr. Nesrine Hammar)  
**Tools:** MongoDB, VS Code (MongoDB Playground), `mongosh`  
**Dataset:** `products.json` (11 initial documents, 12 after insertion, 11 after cleanup)

---

## 1. Executive Summary

This report documents a practical implementation of core **MongoDB** operations on a heterogeneous product catalog (`store_db.products`). The dataset reflects real-world NoSQL document modeling, combining flat fields, arrays (`type`, `for`), and deeply nested embedded documents (`limits.voice`, `limits.data`, `additional_tarriffs`).

The 10 queries executed cover:
- **CRUD Operations:** `insertOne`, `find`, `countDocuments`, `updateOne`, `updateMany`, `deleteMany`
- **Query & Filter Operators:** Projection, `$in`, `$gte`, `$lt`, and Dot Notation for embedded documents
- **Read Modifiers:** `sort()`, `limit()`, and `skip()` (pagination)
- **Update Operators:** `$set` and `$inc`

---

## 2. Dataset Overview (`store_db.products`)

Before running the queries, the `products.json` dataset was imported into the `store_db` database under the `products` collection.

| Metric | Value |
| :--- | :--- |
| **Initial Document Count** | 11 documents |
| **Product Types** | `phone`, `accessory` (`charger`, `case`), `warranty`, `service`, `tv` |
| **Schema Characteristics** | Flexible schema with polymorphic `_id` (strings and `ObjectId`), arrays, and nested objects |

---

## 3. Executed Queries, Outputs & Insights

### Query 1: `[CRUD - Create]` Insert a New Product (`insertOne`)
**Objective:** Add a new flagship smartphone (`AC9 Pro Phone`) to the collection.

```javascript
db.products.insertOne({
  _id: "ac9",
  name: "AC9 Pro Phone",
  brand: "ACME",
  type: "phone",
  price: 450,
  rating: 4.8,
  warranty_years: 2,
  available: true
});
```

**Result:**
```json
{
  "acknowledged": true,
  "insertedId": "ac9"
}
```
> **Insight:** The insertion succeeded with a custom string `_id` (`"ac9"`), matching the convention used by existing phones (`"ac3"`, `"ac7"`). Total collection count increased from **11 to 12 documents**.

---

### Query 2: `[CRUD - Read + Projection]` Available Products
**Objective:** Display only the `name`, `price`, and `rating` of all currently available products while excluding `_id`.

```javascript
db.products.find(
  { available: true },
  { _id: 0, name: 1, price: 1, rating: 1 }
);
```

**Result:**
```json
[
  { "name": "AC3 Phone", "price": 200, "rating": 3.8 },
  { "name": "AC3 Case Red", "price": 12, "rating": 4 },
  { "name": "AC9 Pro Phone", "price": 450, "rating": 4.8 }
]
```
> **Insight:** Using projection reduces network payload size by returning only the required attributes. Out of 12 documents, only 3 explicitly have `available: true`.

---

### Query 3: `[Dot Notation]` Service Plans with Unlimited Data
**Objective:** Query inside nested embedded documents (`limits.data.n`) to identify service plans offering `"unlimited"` data.

```javascript
db.products.find({
  "limits.data.n": "unlimited"
});
```

**Result:**
```json
[
  {
    "_id": "507d95d5719dbef170f15bff",
    "name": "Phone Service Core Plan",
    "type": "service",
    "monthly_price": 60,
    "rating": 3,
    "limits": {
      "voice": { "units": "minutes", "n": 1000, "over_rate": 0.05 },
      "data": { "n": "unlimited", "over_rate": 0 },
      "sms": { "n": "unlimited", "over_rate": 0 }
    },
    "term_years": 1
  },
  {
    "_id": "507d95d5719dbef170f15c00",
    "name": "Phone Service Family Plan",
    "type": "service",
    "monthly_price": 90,
    "rating": 4,
    "limits": {
      "voice": { "units": "minutes", "n": 1200, "over_rate": 0.05 },
      "data": { "n": "unlimited", "over_rate": 0 },
      "sms": { "n": "unlimited", "over_rate": 0 }
    },
    "sales_tax": true,
    "term_years": 2
  }
]
```
> **Insight:** MongoDB's dot notation seamlessly traverses embedded objects without requiring SQL-style table joins. Two out of three phone service plans include unlimited data and SMS.

---

### Query 4: `[Filter Operators]` Accessories Priced at $12 or Higher
**Objective:** Filter array fields (`type: "accessory"`) combined with a numeric comparison operator (`$gte`).

```javascript
db.products.find({
  type: "accessory",
  price: { $gte: 12 }
});
```

**Result:**
```json
[
  {
    "_id": "507d95d5719dbef170f15bf9",
    "name": "AC3 Series Charger",
    "type": ["accessory", "charger"],
    "price": 19,
    "rating": 2.8,
    "warranty_years": 0.25,
    "for": ["ac3", "ac7", "ac9"]
  },
  {
    "_id": "507d95d5719dbef170f15bfa",
    "name": "AC3 Case Green",
    "type": ["accessory", "case"],
    "color": "green",
    "price": 12,
    "rating": 1,
    "warranty_years": 0
  },
  {
    "_id": "507d95d5719dbef170f15bfc",
    "name": "AC3 Case Black",
    "type": ["accessory", "case"],
    "color": "black",
    "price": 12.5,
    "rating": 2,
    "warranty_years": 0.25,
    "available": false,
    "for": "ac3"
  },
  {
    "_id": "507d95d5719dbef170f15bfd",
    "name": "AC3 Case Red",
    "type": ["accessory", "case"],
    "color": "red",
    "price": 12,
    "rating": 4,
    "warranty_years": 0.25,
    "available": true,
    "for": "ac3"
  }
]
```
> **Insight:** In MongoDB, querying a scalar value against an array field (`type: "accessory"`) matches any document where the array contains that element. All 4 accessories are priced between $12 and $19.

---

### Query 5: `[CRUD - Read + Count]` Count Highly Rated Products
**Objective:** Count how many products have a rating of `4` or higher.

```javascript
db.products.countDocuments({
  rating: { $gte: 4 }
});
```

**Result:**
```json
5
```
> **Insight:** 5 out of 12 products (41.7%) achieve a rating of 4 or above: `AC7 Phone`, `Phone Extended Warranty`, `AC3 Case Red`, `Phone Service Family Plan`, and `AC9 Pro Phone`.

---

### Query 6: `[Read Modifiers: sort, limit]` Top 3 Highest-Rated Products
**Objective:** Retrieve the top 3 products sorted by `rating` in descending order.

```javascript
db.products.find()
  .sort({ rating: -1 })
  .limit(3);
```

**Result:**
```json
[
  {
    "_id": "507d95d5719dbef170f15bfb",
    "name": "Phone Extended Warranty",
    "type": "warranty",
    "price": 38,
    "rating": 5,
    "warranty_years": 2,
    "for": ["ac3", "ac7", "ac9", "qp7", "qp8", "qp9"]
  },
  {
    "_id": "ac9",
    "name": "AC9 Pro Phone",
    "brand": "ACME",
    "type": "phone",
    "price": 450,
    "rating": 4.8,
    "warranty_years": 2,
    "available": true
  },
  {
    "_id": "ac7",
    "name": "AC7 Phone",
    "brand": "ACME",
    "type": "phone",
    "price": 320,
    "rating": 4,
    "warranty_years": 1,
    "available": false
  }
]
```
> **Insight:** Chaining `.sort()` and `.limit()` efficiently identifies top-performing items. *(Note: `AC3 Case Red` and `Phone Service Family Plan` also share a rating of `4`.)*

---

### Query 7: `[Read Modifiers: skip, limit]` Pagination
**Objective:** Skip the first 2 products and display the next 3, sorted alphabetically by `name`.

```javascript
db.products.find()
  .sort({ name: 1 })
  .skip(2)
  .limit(3);
```

**Result:**
```json
[
  { "_id": "507d95d5719dbef170f15bfd", "name": "AC3 Case Red", "price": 12, "rating": 4 },
  { "_id": "ac3", "name": "AC3 Phone", "price": 200, "rating": 3.8 },
  { "_id": "507d95d5719dbef170f15bf9", "name": "AC3 Series Charger", "price": 19, "rating": 2.8 }
]
```
> **Insight:** Combining `skip()` and `limit()` with a deterministic `sort()` implements pagination, skipping `AC3 Case Black` and `AC3 Case Green`.

---

### Query 8: `[CRUD - Update + $set]` Update Product Availability
**Objective:** Mark `"AC7 Phone"` (`_id: "ac7"`) as available (`true`).

```javascript
db.products.updateOne(
  { _id: "ac7" },
  { $set: { available: true } }
);
```

**Result:**
```json
{
  "acknowledged": true,
  "insertedId": null,
  "matchedCount": 1,
  "modifiedCount": 1,
  "upsertedCount": 0
}
```
> **Insight:** The `$set` operator modifies only the specified field (`available`) while preserving all other fields inside the document.

---

### Query 9: `[Update Operators: $inc]` Bulk Price Adjustment
**Objective:** Increase the price of all `"case"` products by `$2`.

```javascript
db.products.updateMany(
  { type: "case" },
  { $inc: { price: 2 } }
);
```

**Result:**
```json
{
  "acknowledged": true,
  "insertedId": null,
  "matchedCount": 3,
  "modifiedCount": 3,
  "upsertedCount": 0
}
```
> **Insight:** All 3 cases (`Green`, `Black`, `Red`) were matched and updated atomically from `$12`, `$12.5`, and `$12` to `$14`, `$14.5`, and `$14`.

---

### Query 10: `[CRUD - Delete]` Remove Low-Rated Products
**Objective:** Delete all products with a rating strictly less than `2`.

```javascript
db.products.deleteMany({
  rating: { $lt: 2 }
});
```

**Result:**
```json
{
  "acknowledged": true,
  "deletedCount": 1
}
```
> **Insight:** Only `AC3 Case Green` (rating `1`) met the deletion condition. After this cleanup step, the final collection contains **11 documents**.

---

## 4. Conclusion

This project demonstrates how MongoDB's flexible document model handles diverse product catalogs—including hardware, accessories, warranties, and nested service plans—without rigid table schemas or costly joins. All core CRUD, filtering, dot notation, pagination, and update operations were executed and validated successfully via VS Code MongoDB Playground.