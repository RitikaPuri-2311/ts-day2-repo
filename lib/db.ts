import fs from "fs/promises";

import path from "path";

import { User }
from "@/types/user";


export interface Database {
  users: User[];
}


const dbPath =
  path.join(
    process.cwd(),
    "data",
    "db.json"
  );


export async function readDatabase():
Promise<Database> {

  const file =
    await fs.readFile(
      dbPath,
      "utf-8"
    );

  return JSON.parse(file);
}


export async function writeDatabase(
  data: Database
): Promise<void> {

  await fs.writeFile(
    dbPath,
    JSON.stringify(data, null, 2)
  );
}