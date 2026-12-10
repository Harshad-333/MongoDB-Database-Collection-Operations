const { MongoClient, Int32 } = require('mongodb');

// Connection URI for MongoDB Atlas
const MONGO_URI = 'mongodb+srv://25pmc059_db_user:Harshad2026@harshad.ziawmsj.mongodb.net/?appName=harshad';
const DB_NAME = 'studentdb';
const COLLECTION_NAME = 'student';

async function runStudentDatabaseOperations() {
  const client = new MongoClient(MONGO_URI);

  try {
    // Connect to MongoDB server
    await client.connect();
    console.log('Connected successfully to MongoDB server.');

    // 1. Create or access the 'studentdb' database
    const database = client.db(DB_NAME);
    console.log(`Accessed database: ${DB_NAME}`);

    // 2. Create the 'student' collection (drop first if re-running script)
    const existingCollections = await database.listCollections({ name: COLLECTION_NAME }).toArray();
    if (existingCollections.length > 0) {
      await database.collection(COLLECTION_NAME).drop();
    }
    const studentCollection = await database.createCollection(COLLECTION_NAME);
    console.log(`Created collection: ${COLLECTION_NAME}`);

    // 3. Insert student records with explicit Integer and String types
    const studentRecords = [
      { id: new Int32(101), name: 'Harshad Imale', marks: new Int32(92) },
      { id: new Int32(102), name: 'Anil Salunkhe', marks: new Int32(85) },
      { id: new Int32(103), name: 'Ujjwal Mane', marks: new Int32(88) },
      { id: new Int32(104), name: 'Shrenik Patil', marks: new Int32(90) }
    ];

    const insertResult = await studentCollection.insertMany(studentRecords);
    console.log(`Inserted ${insertResult.insertedCount} student records successfully.\n`);

    // 4. Display all inserted records
    const allStudents = await studentCollection.find({}, { projection: { _id: 0 } }).toArray();
    console.log('--- Inserted Student Records ---');
    console.table(allStudents);

  } catch (error) {
    console.error('Database operation failed:', error);
  } finally {
    // Close the database connection
    await client.close();
    console.log('\nMongoDB connection closed.');
  }
}

runStudentDatabaseOperations();
