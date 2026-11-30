// First thing we need is to require the mongodb module:
// const { MongoClient } = require('mongodb');

// Next, we have to set up our client and database connections:
async function connectToDataBase() {
    // I'm saving my sensitive data in a .env file.
    // Remember to run the node script with "node --env-file=.env mongo.js"
    const db_password = process.env.PASSWORD;
    const username = process.env.USER;

    // This is obtained from Atlas. Your connection string WILL BE DIFFERENT. This will not work if you don't replace this with your connection string!
    const uri = `mongodb+srv://${username}:${db_password}@sodv1201-25jan-projectd.3h7xp.mongodb.net/?retryWrites=true&w=majority&appName=SODV1201-25JAN-ProjectDatabase`;

    // let's create a new "client" to connect to the dabase:
    const client = new MongoClient(uri);

    try {
        //let's establish the connection:
        await client.connect();
        //Let's list our databases so that we know our connection is good!
        await listDatabases(client);
    } catch(e) {
        console.log(e);
    } finally {
        await client.close();
    }
}

// Now we have to invoke the function to actually create the connection!
// connectToDataBase();

// This function uses our client connection to request the list of databases and log to console:
async function listDatabases(client) {
    const databaseList = await client.db().admin().listDatabases();
    console.log("databases:");
    databaseList.databases.forEach(db => {
        console.log(` - ${db.name}`);
    });
}

const password = "pass@word#123";
const encodedPassword = encodeURIComponent(password);
console.log(encodedPassword);
 