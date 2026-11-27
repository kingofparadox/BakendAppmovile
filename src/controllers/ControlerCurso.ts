import type { Request, Response } from "express";
import {
    listarCursos,
    obtenerCursoPorId,
    listarCursosPorAsignatura,
    listarCursosPorProfesor,
    crearCurso,
    actualizarCurso,
    matricularEstudiante,
    eliminarCurso,
} from "../services/CursoService.js";

function parseId(rawId: string |string[] | undefined): number | null {
    if (!rawId) return null;
    const id = Number(rawId);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : "Error interno del servidor";
}

export async function getCursos(req: Request, res: Response): Promise<void> {
    try {
        const asignaturaId = parseId(req.query.asignaturaId as string | undefined);
        const profesorId = parseId(req.query.profesorId as string | undefined);

        if (asignaturaId) {
            res.status(200).json(await listarCursosPorAsignatura(asignaturaId));
            return;
        }
        if (profesorId) {
            res.status(200).json(await listarCursosPorProfesor(profesorId));
            return;
        }

        res.status(200).json(await listarCursos());
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function getCursoById(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de curso inválido" });
        return;
    }

    try {
        const found = await obtenerCursoPorId(id);
        if (!found) {
            res.status(404).json({ message: "Curso no encontrado" });
            return;
        }
        res.status(200).json(found);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function postCurso(req: Request, res: Response): Promise<void> {
    try {
        const created = await crearCurso(req.body);
        res.status(201).json(created);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function patchCurso(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de curso inválido" });
        return;
    }

    try {
        const updated = await actualizarCurso(id, req.body);
        if (!updated) {
            res.status(404).json({ message: "Curso no encontrado" });
            return;
        }
        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function postMatricularEstudiante(
    req: Request,
    res: Response,
): Promise<void> {
    const cursoId = parseId(req.params.id);
    const estudianteId = parseId(String(req.body?.estudianteId ?? ""));

    if (!cursoId || !estudianteId) {
        res.status(400).json({ message: "ID de curso o estudiante inválido" });
        return;
    }

    try {
        const updated = await matricularEstudiante(cursoId, estudianteId);
        if (!updated) {
            res.status(404).json({ message: "Curso no encontrado" });
            return;
        }
        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function deleteCurso(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de curso inválido" });
        return;
    }

    try {
        const deleted = await eliminarCurso(id);
        if (!deleted) {
            res.status(404).json({ message: "Curso no encontrado" });
            return;
        }
        res.status(200).json(deleted);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}