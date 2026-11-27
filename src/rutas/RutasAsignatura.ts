import { Router } from "express";
import {
    getAsignaturas,
    getAsignaturaById,
    postAsignatura,
    patchAsignatura,
    deleteAsignatura,
} from "../controllers/ControlerAsignatura.js";

const router = Router();

router.get("/", getAsignaturas);
router.get("/:id", getAsignaturaById);
router.post("/", postAsignatura);
router.patch("/:id", patchAsignatura);
router.delete("/:id", deleteAsignatura);

export default router;