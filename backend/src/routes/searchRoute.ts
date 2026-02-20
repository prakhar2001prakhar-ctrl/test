import { Router } from "express";
import { getAllItems } from "../controllers/searchController";

const router = Router();

router.get("/", getAllItems);


export default router;
