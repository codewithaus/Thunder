import { MongoClient } from 'mongodb';

async function runGetStarted() {
  // Replace the uri string with your connection string
  const uri = 'mongodb://kishancpp1_db_user:J0Vt9NxT3JrIdM04@ac-jbwiac9-shard-00-00.8ya3cjd.mongodb.net:27017,ac-jbwiac9-shard-00-01.8ya3cjd.mongodb.net:27017,ac-jbwiac9-shard-00-02.8ya3cjd.mongodb.net:27017/?ssl=true&replicaSet=atlas-sw489e-shard-0&authSource=admin&appName=Cluster0';
  const client = new MongoClient(uri);

  try {
    const database = client.db('Utkarsh_Lallu');
    const movies = database.collection('ToBe');

    // Queries for a movie that has a title value of 'Back to the Future'
    const query = { title: 'Back to the Future' };
    const movie = await movies.insertMany([
   { "prodId": 100, "price": 20, "quantity": 125 },
   { "prodId": 101, "price": 10, "quantity": 234 },
   { "prodId": 102, "price": 15, "quantity": 432 },
   { "prodId": 103, "price": 17, "quantity": 320 }
   ]);
    console.log(movie);
  } finally {
    await client.close();
  }
}
runGetStarted().catch(console.dir);

