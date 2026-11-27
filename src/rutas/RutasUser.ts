import { Router } from "express";
import {
    getRoles,
    getRolById,
    postRol,
    deleteRol,
    getUsuarios,
    getUsuarioById,
    postUsuario,
    patchUsuario,
    deleteUsuario,
    postLogin,
} from "../controllers/ControlerUserRepo.js";

const router = Router();

// Roles: /api/v1/roles/...
router.get("/roles", getRoles);
router.get("/roles/:id", getRolById);
router.post("/roles", postRol);
router.delete("/roles/:id", deleteRol);

// Usuarios y auth: /api/v1/usuarios/...
router.post("/usuarios/login", postLogin);
router.get("/usuarios", getUsuarios);
router.get("/usuarios/:id", getUsuarioById);
router.post("/usuarios", postUsuario);
router.patch("/usuarios/:id", patchUsuario);
router.delete("/usuarios/:id", deleteUsuario);

export default router;