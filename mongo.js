// First, let's import the mongoclient. Make sure to run "npm i mongodb" in this folder first.
const { MongoClient } = require('mongodb');
require('dotenv').config(); // this automatically scans for .env and injects their values into the process.argv array


// Let's set up our database connection:
async function connectToDatabase() {
    // I am protecting my authentication information inside of a .env file.
    const db_password = process.env.PASSWORD;
    const username = process.env.USER;
    const YourConnectionStringAfterTheAtSymbol = process.env.CONNECTION_STRING; // This had errors when loading from .env
    // paste the uri from Atlas; edit the username and password to match yours.
    const uri = `mongodb+srv://${username}:${db_password}@${YourConnectionStringAfterTheAtSymbol}/}`

    // This is my connection string:
    //"mongodb+srv://bill:F5zL8hTHD2LzbiT3@sodv1251-fall26.diwywwu.mongodb.net/"

    // We must create a client to connect to a MongoDB deployment on Atlas. 
    const client = new MongoClient(uri);

    try {
        // Let's try to connect to our cluster:
        await client.connect();
        console.log("Connected");
        // And create the new user:
        await createUser(client, newUser);
        console.log("Created user");
    } catch (e) {
        console.error(e);
    } finally {
        // We'll close the connection afterward.
        await client.close();
        console.log("Disconnected");
    }
}

// Let's run our function:
connectToDatabase();

// let's define a function to retrieve our list of databases:
async function listDatabases(client) {
    // using our client (connection), let's access our databases
    const databasesList = await client.db().admin().listDatabases();
    console.log(`Databases:`);
    databasesList.databases.forEach(db => {
        console.log(`- ${db.name}`);
    });
}

// As an example, we will create a new user in our "users" collection:

// I need to define my database and my collection names:
    const database = "project_database"; // Check your MongoDB Compass or Atlas and replace this with ANY database name that exist there.
    const collection = "users"; // In the database you selected, look for any collections and replace this string with its name.

// Define a new user:
const newUser = {
    username: "WillMunhoz Created By RENDER",
    email: "wpereiramunhoz@bowvalleycollege.ca"
}

async function createUser(client, newUser) {
    const result = await client
    .db(database)           // This is the database we're accessing
    .collection(collection) // this is the collection we're accessing
    .insertOne(newUser); // this is the action we're requesting! 
    // Insert One: https://www.mongodb.com/docs/drivers/node/current/fundamentals/crud/write-operations/insert/#insert-a-single-document

    // Let's add a confirmation message. Notice an insertedID is given by default.
    console.log(`New listing added. Id: ${result.insertedId}`);
    // This is how we query on MongoDB to search for that element: {_id: ObjectId("paste the id here")}
}