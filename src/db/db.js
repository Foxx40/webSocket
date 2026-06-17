import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

const connectionString = process.env.DATABASE_URL;


async function dbConnect() {

  const client = postgres(connectionString);
  console.log(connectionString)
  const db = drizzle(client);
  return { db, client };
}
export const { db, client } = await dbConnect();
