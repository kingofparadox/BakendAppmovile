import { Router } from "express";
import asignaturaRoutes from "./RutasAsignatura.js";
import cursoRoutes from "./RutasCurso.js";
import mensajeRoutes from "./RutasMensaje.js";
import userRolRoutes from "./RutasUser.js";

const apiV1Router = Router();

apiV1Router.use("/asignatura", asignaturaRoutes);
apiV1Router.use("/curso", cursoRoutes);
apiV1Router.use("/mensajes", mensajeRoutes);
apiV1Router.use("/", userRolRoutes);

export default apiV1Router;