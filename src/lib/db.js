import fs from "fs";
import path from "path";

const FILE_PATH = path.join(process.cwd(), "db.json");

function inisialisasiDb() {
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(
      FILE_PATH,
      JSON.stringify({ users: [], pelanggan: [] }, null, 2),
      "utf-8"
    );
  }
}

export function bacaDb() {
  inisialisasiDb();
  try {
    const data = fs.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return { users: [], pelanggan: [] };
  }
}

export function tulisDb(data) {
  inisialisasiDb();
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
}
