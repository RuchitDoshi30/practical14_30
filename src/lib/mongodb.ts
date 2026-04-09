import { MongoClient, Db } from "mongodb";

type GlobalWithMongo = typeof globalThis & {
  _mongoClient?: MongoClient;
  _mongoDb?: Db;
};

let client: MongoClient | undefined = (globalThis as GlobalWithMongo)._mongoClient;
let db: Db | undefined = (globalThis as GlobalWithMongo)._mongoDb;

export async function getDb(): Promise<Db> {
  if (db) return db;
  if (!client) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI is not set");
    }
    client = new MongoClient(uri, {});
    (globalThis as GlobalWithMongo)._mongoClient = client;
  }
  await client.connect();
  db = client.db(process.env.MONGODB_DB || "dev_portfolio");
  (globalThis as GlobalWithMongo)._mongoDb = db;
  return db;
}

