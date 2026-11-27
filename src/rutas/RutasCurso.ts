import { Router } from "express";
import {
    getCursos,
    getCursoById,
    postCurso,
    patchCurso,
    postMatricularEstudiante,
    deleteCurso,
} from "../controllers/ControlerCurso.js";

const router = Router();

router.get("/", getCursos);
router.get("/:id", getCursoById);
router.post("/", postCurso);
router.patch("/:id", patchCurso);
router.post("/:id/estudiantes", postMatricularEstudiante);
router.delete("/:id", deleteCurso);

export default router;