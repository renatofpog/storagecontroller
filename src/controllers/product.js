import { openDataBase } from "../database.js";

export const listProducts = async (request, response) => {
  let db;
  try {
    db = await openDataBase();
    const products = await db.all(`
            SELECT * FROM products
            `);

    return response.status(200).json(products);
  } catch (error) {
    console.error("Erro ao listar produtos.", error);
    return response.status(500).json({ message: "Erro ao listar produtos." });
  } finally {
    if (db) await db.close()
  }
};
