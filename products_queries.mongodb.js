// ============================================================================
// MongoDB Playground Script: store_db.products
// Covers CRUD Operations, Dot Notation, Filter Operators, Read Modifiers,
// and Update Operators based on Dr. Nesrine Hammar's MongoDB Course.
// ============================================================================

// Select the database (VS Code Playground syntax)
use("store_db");

// 1. [CRUD - Create] Insert a new product (insertOne)
// Question: Add a new smartphone product to the collection.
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

// 2. [CRUD - Read + Projection] Query specific fields
// Question: Display only the name, price, and rating of all available products without _id.
db.products.find(
  { available: true },
  { _id: 0, name: 1, price: 1, rating: 1 }
);

// 3. [Dot Notation - Embedded Documents] Query nested fields
// Question: Find all service plans that have "unlimited" data.
db.products.find({
  "limits.data.n": "unlimited"
});

// 4. [Filter Operators: $gte] Query arrays and numeric conditions
// Question: Find all accessories that have a price of 12 or higher.
db.products.find({
  type: "accessory",
  price: { $gte: 12 }
});

// 5. [CRUD - Read + Count] Count matching documents
// Question: How many products have a rating of 4 or higher?
db.products.countDocuments({
  rating: { $gte: 4 }
});

// 6. [Read Modifiers: sort, limit] Sort and limit results
// Question: Display the top 3 highest-rated products (sorted by rating descending).
db.products.find()
  .sort({ rating: -1 })
  .limit(3);

// 7. [Read Modifiers: skip, limit] Pagination
// Question: Skip the first 2 products and display the next 3, sorted by name ascending.
db.products.find()
  .sort({ name: 1 })
  .skip(2)
  .limit(3);

// 8. [CRUD - Update + $set] Update a single document
// Question: Mark the "AC7 Phone" as available (true).
db.products.updateOne(
  { _id: "ac7" },
  { $set: { available: true } }
);

// 9. [Update Operators: $inc] Increment a numeric field
// Question: Increase the price of all products with type "case" by 2.
db.products.updateMany(
  { type: "case" },
  { $inc: { price: 2 } }
);

// 10. [CRUD - Delete + $lt] Delete matching documents
// Question: Delete all products that have a rating strictly less than 2.
db.products.deleteMany({
  rating: { $lt: 2 }
});
