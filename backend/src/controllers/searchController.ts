import { Request, Response } from "express";
import pool from "../config/database";
import { RowDataPacket, ResultSetHeader } from "mysql2";

export const getAllItems = async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      `
      SELECT *
      FROM (
        SELECT id, name, 'folder' AS type, created_at, NULL AS file_size FROM folders
        UNION ALL
        SELECT id, name, 'document' AS type, created_at, file_size FROM documents
      ) AS all_items
      ORDER BY created_at DESC
      `,
    );

    res.json(rows);
  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({ error: "Failed to fetch items" });
  }
};
