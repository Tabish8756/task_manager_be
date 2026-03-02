import Router from "express";
import Project from "../models/project-model";
import { authMiddleware } from "../middleware/authorization";
import { getProjectDetails, createProject } from "../controllers/project";

const router = Router();

router.get("/details", authMiddleware, getProjectDetails);
router.post("/create", authMiddleware, createProject);


export default router;