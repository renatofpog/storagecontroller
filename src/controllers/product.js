import { openDataBase } from "../database.js";

export const listProducts = async (request, response) => {
  let db;
  try {
    db = await openDataBase();
    const products = await db.all(`SELECT * FROM products`);
    return response.status(200).json(products);
  } catch (error) {
    console.error("Erro ao listar produtos.", error);
    return response.status(500).json({ message: "Erro ao listar produtos." });
  } finally {
    if (db) await db.close();
  }
};

export const registerProduct = async (request, response) => {
  let db;
  try {
    const { name, quantity, category } = request.body;

    db = await openDataBase();
    const result = await db.run(
      `
      INSERT INTO products (name, quantity, category)
      VALUES (?, ?, ?)
      `,
      [name, quantity, category],
    );

    return response.status(201).json({
      id: result.lastID,
      name,
      message: "Produto cadastrado com sucesso!",
    });
  } catch (error) {
    console.error("Erro ao cadastrar produto:", error);
    return response.status(500).json({ message: "Erro ao cadastrar produto, tente novamente!" });
  } finally {
    if (db) await db.close();
  }
};