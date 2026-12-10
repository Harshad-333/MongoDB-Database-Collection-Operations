// MongoDB Shell (mongosh) Script for Q1 (B)

// 1. Create or access the database named 'studentdb'
use studentdb;

// 2. Explicitly create the 'student' collection with schema validation
db.createCollection("student", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["id", "name", "marks"],
      properties: {
        id: { bsonType: "int", description: "Student ID must be an integer" },
        name: { bsonType: "string", description: "Student name must be a string" },
        marks: { bsonType: "int", description: "Student marks must be an integer" }
      }
    }
  }
});

// 3. Insert student records into the 'student' collection
db.student.insertMany([
  { id: NumberInt(101), name: "Harshad Imale", marks: NumberInt(92) },
  { id: NumberInt(102), name: "Anil Salunkhe", marks: NumberInt(85) },
  { id: NumberInt(103), name: "Ujjwal Mane", marks: NumberInt(88) },
  { id: NumberInt(104), name: "Shrenik Patil", marks: NumberInt(90) }
]);

// 4. Display all inserted records
db.student.find({}, { _id: 0 }).pretty();
