# MongoDB Complete Notes
## Class-wise review and placement revision

These notes consolidate the MongoDB material in Class 1 and Class 2, retain the JavaScript foundations from Class 3, and add clearly labelled revision topics for practical work and interviews.

## 1. What is MongoDB?

MongoDB is a document-oriented NoSQL database. It stores data as BSON documents inside collections.

- Database: container for collections.
- Collection: group of documents, broadly comparable to a SQL table.
- Document: set of field-value pairs, broadly comparable to a SQL row.
- Field: a named value inside a document.
- BSON: Binary JSON, MongoDB's storage and interchange representation.
- `_id`: unique primary identifier for each document. MongoDB creates an ObjectId by default when one is not supplied.

Example:
```javascript
{
  _id: ObjectId("..."),
  name: "Asha",
  age: 22,
  isActive: true,
  skills: ["Python", "JavaScript"],
  address: {
    city: "Bhubaneswar",
    state: "Odisha"
  }
}
```

## 2. SQL vs MongoDB

| SQL / Relational | MongoDB |
|---|---|
| Database | Database |
| Table | Collection |
| Row | Document |
| Column | Field |
| Primary key | `_id` |
| JOIN | `$lookup` in aggregation, or embedding/references |

SQL commonly uses fixed table schemas, foreign keys, and joins. MongoDB has a flexible document schema by default. That flexibility does not mean every document should be designed differently: consistent field names and types make applications easier to maintain.

### Embedding vs referencing

- Embed related data when it is usually read with the parent and remains reasonably bounded.
- Reference another document when the related data is shared, independently updated, or can grow without bound.
- MongoDB supports both patterns. The right choice depends on read/write patterns and data relationships.

## 3. MongoDB Shell (mongosh)

Start the shell:
```bash
mongosh
```

Useful database commands:
```javascript
show dbs
use school
db
db.createCollection("students")
show collections
```

The `use` command switches context. A database is persisted when data is stored or a collection is explicitly created. Empty databases may not appear in `show dbs`.

## 4. CRUD operations

Assume a collection named `students`.

### Create

```javascript
db.students.insertOne({
  name: "Asha",
  age: 22,
  course: "MCA",
  city: "Bhubaneswar"
})

db.students.insertMany([
  { name: "Ravi", age: 24, course: "MCA" },
  { name: "Neha", age: 21, course: "BCA" }
])
```

### Read

```javascript
db.students.find()
db.students.findOne({ name: "Asha" })
db.students.find({ course: "MCA" })
db.students.find({ age: { $gte: 21 } })
```

### Update

```javascript
db.students.updateOne(
  { name: "Asha" },
  { $set: { age: 23 } }
)

db.students.updateMany(
  { course: "MCA" },
  { $set: { department: "Computer Science" } }
)
```

### Delete

```javascript
db.students.deleteOne({ name: "Asha" })
db.students.deleteMany({ age: { $lt: 18 } })
```

Always inspect the filter before updating or deleting. An empty filter in `deleteMany({})` deletes every document in that collection.

## 5. Query operators

### Comparison operators

| Operator | Meaning |
|---|---|
| `$eq` | Equal |
| `$ne` | Not equal |
| `$gt` | Greater than |
| `$gte` | Greater than or equal |
| `$lt` | Less than |
| `$lte` | Less than or equal |
| `$in` | Matches any value in an array |
| `$nin` | Matches none of the values in an array |

Examples:
```javascript
db.students.find({ age: { $gt: 20 } })
db.students.find({ city: { $in: ["Bhubaneswar", "Cuttack"] } })
db.students.find({ age: { $gte: 18, $lte: 25 } })
```

### Logical operators

- `$and`: all conditions must match.
- `$or`: at least one condition must match.
- `$not`: negates a condition.
- `$nor`: none of the conditions may match.

```javascript
db.students.find({
  $or: [
    { city: "Bhubaneswar" },
    { age: { $lt: 20 } }
  ]
})
```

## 6. Projection, sorting, and pagination

Projection controls which fields are returned:
```javascript
db.students.find({}, { name: 1, age: 1 })
db.students.find({}, { _id: 0, name: 1, age: 1 })
```

Sorting:
```javascript
db.students.find().sort({ age: 1 })  // ascending
db.students.find().sort({ age: -1 }) // descending
```

Limit and skip:
```javascript
db.students.find().limit(5)
db.students.find().skip(5).limit(5)
```

In a projection, inclusion and exclusion generally cannot be mixed, except that `_id` may be excluded while including other fields.

## 7. Update operators

- `$set`: set or replace a field value.
- `$unset`: remove a field.
- `$inc`: increment or decrement a numeric field.
- `$rename`: rename a field.
- `$push`: append a value to an array.
- `$addToSet`: add a value only if it is not already present.
- `$pull`: remove matching values from an array.

```javascript
db.students.updateOne(
  { name: "Asha" },
  {
    $set: { city: "Cuttack" },
    $inc: { age: 1 },
    $addToSet: { skills: "MongoDB" }
  }
)
```

## 8. Arrays and embedded documents

Query an array:
```javascript
db.students.find({ skills: "Python" })
```

Add an array item:
```javascript
db.students.updateOne(
  { name: "Asha" },
  { $push: { skills: "Django" } }
)
```

Query an embedded field using dot notation:
```javascript
db.students.find({ "address.city": "Bhubaneswar" })
```

## 9. Aggregation framework (additional revision)

Aggregation processes documents through an ordered pipeline of stages.

Common stages:
- `$match`: filter documents.
- `$group`: group documents and calculate aggregate values.
- `$project`: reshape or select fields.
- `$sort`: order documents.
- `$limit`: restrict the number of results.
- `$unwind`: deconstruct an array field.
- `$lookup`: join data from another collection.

Example: count students by course.
```javascript
db.students.aggregate([
  {
    $group: {
      _id: "$course",
      totalStudents: { $sum: 1 }
    }
  },
  { $sort: { totalStudents: -1 } }
])
```

## 10. Indexes (additional revision)

Indexes help MongoDB find documents efficiently without scanning every document in a collection for many query patterns. Indexes consume storage and add write overhead, so create indexes for actual query patterns.

```javascript
db.students.createIndex({ email: 1 }, { unique: true })
db.students.getIndexes()
db.students.dropIndex("email_1")
```

- `1`: ascending index order.
- `-1`: descending index order.
- A unique index prevents duplicate indexed values, subject to MongoDB's index rules.

## 11. Data modelling and validation (additional revision)

Plan document shape around application access patterns. Use clear field names, consistent types, and bounded arrays. MongoDB supports schema validation rules to enforce expected document structure even though collections are flexible by default.

## 12. Class 3: JavaScript foundations

The third class notes cover JavaScript foundations that are useful when working with `mongosh`: variables, tokens, conditions, loops, functions, strings, arrays, and objects.

Important corrections:
- The keyword is `const`, not `cons`.
- `let` and `const` are block-scoped; `var` is function-scoped.
- A function without an explicit `return` returns `undefined`.
- `map()`, `filter()`, `reduce()`, and `sort()` are array methods. `fetch()` is a Web API.

## 13. Interview revision questions

1. What is MongoDB?
2. What is the difference between SQL and NoSQL?
3. What is BSON?
4. What is a document and what is a collection?
5. What is the purpose of the `_id` field?
6. Does MongoDB have a schema?
7. What is the difference between `find()` and `findOne()`?
8. What is the difference between `insertOne()` and `insertMany()`?
9. What is the difference between `updateOne()` and `updateMany()`?
10. What are `$set`, `$inc`, and `$unset`?
11. What is projection?
12. What is the difference between `deleteOne()` and `deleteMany()`?
13. What are embedded documents and references?
14. What is an aggregation pipeline?
15. What is an index and why is it useful?

## 14. Practice tasks

Use a `students` collection and practise:

1. Create a database named `college`.
2. Insert at least five student documents using `insertMany()`.
3. Find all students and find one student by name.
4. Find students whose age is greater than 20.
5. Find students from Bhubaneswar or Cuttack.
6. Display only name and course.
7. Sort students by age in descending order and limit the result to three.
8. Update one student's city and increment their age.
9. Add a skill to a student's skills array.
10. Delete one test document.
11. Use aggregation to count students by course.
12. Create an index on email and inspect the indexes.

## Scope and accuracy note

- Class 1 source material: SQL vs MongoDB and JavaScript foundations.
- Class 2 source material: database selection, shell commands, collection creation, and basic insert/read operations.
- Class 3 source material: JavaScript tokens, variables, conditions, loops, functions, strings, arrays, and objects.
- Sections marked as additional revision expand the original class notes; they are not claims that these topics appeared in the uploaded class materials.
