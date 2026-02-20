import { Request, Response } from "express";
import pool from "../config/database";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export const createFolder = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name || name.trim().length === 0)
      return res.status(400).json({ error: "Folder name is required" });

    if (name.length > 255)
      return res.status(400).json({ error: "Max 255 chars allowed" });

    const trimmed = name.trim();

    // duplicate check
    const [exists] = await pool.query<RowDataPacket[]>(
      "SELECT id FROM folders WHERE name = ? LIMIT 1",
      [trimmed],
    );

    if (exists.length > 0)
      return res.status(409).json({ error: "Folder already exists" });

    const [result] = await pool.query<ResultSetHeader>(
      "INSERT INTO folders (name) VALUES (?)",
      [trimmed],
    );

    const [folder] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM folders WHERE id=?",
      [result.insertId],
    );

    res.status(201).json(folder[0]);
  } catch {
    res.status(500).json({ error: "Failed to create folder" });
  }
};

