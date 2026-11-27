import { Router } from "express";
import {
    getMensajesPorCurso,
    getMensajeHiloById,
    postMensajeHilo,
    patchMensajeHilo,
    postMensajeAChat,
    deleteMensajeHilo,
} from "../controllers/ControlerMensaje.js";

const router = Router();

router.get("/curso/:cursoId", getMensajesPorCurso);
router.get("/hilo/:id", getMensajeHiloById);
router.post("/", postMensajeHilo);
router.patch("/hilo/:id", patchMensajeHilo);
router.post("/hilo/:id/chat", postMensajeAChat);
router.delete("/hilo/:id", deleteMensajeHilo);

export default router;