import { Router } from "express";
import {
  createFolder,

} from "../controllers/folderController";

const router = Router();

router.post("/", createFolder);


export default router;
