import { Request, Response } from "express";
import pool from "../config/database";
import { CreateDocumentRequest } from "../types";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export const createDocument = async (req: Request, res: Response) => {
  try {
    const { name, file_type, file_size }: CreateDocumentRequest = req.body;

    // 1️⃣ Validation
    if (!name || name.trim().length === 0) {
      return res.status(400).json({ error: "Document name is required" });
    }
    if (name.length > 255) {
      return res
        .status(400)
        .json({ error: "Document name must be less than 255 characters" });
    }
    if (!file_type || file_type.trim().length === 0) {
      return res.status(400).json({ error: "File type is required" });
    }
    if (!file_size || file_size <= 0) {
      return res
        .status(400)
        .json({ error: "File size must be a positive number" });
    }

    // 2️⃣ Insert document into database
    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO documents (name, file_type, file_size) VALUES (?, ?, ?)",
      [name.trim(), file_type.trim(), file_size],
    );

    // 3️⃣ Fetch the newly created document
    const [newDocument] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM documents WHERE id = ?",
      [result.insertId],
    );

    // 4️⃣ Return the created document
    res.status(201).json(newDocument[0]);
  } catch (error) {
    console.error("Error creating document:", error);
    res.status(500).json({ error: "Failed to create document" });
  }
};
