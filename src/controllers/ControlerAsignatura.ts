import type { Request, Response } from "express";
import {
    listarAsignaturas,
    obtenerAsignaturaPorId,
    crearAsignatura,
    actualizarAsignatura,
    eliminarAsignatura,
} from "../services/AsignaturaService.js"

function parseId(rawId: string |string[] | undefined): number | null {
    if (!rawId) return null;
    const id = Number(rawId);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : "Error interno del servidor";
}

export async function getAsignaturas(_req: Request, res: Response): Promise<void> {
    try {
        const data = await listarAsignaturas();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function getAsignaturaById(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de asignatura inválido" });
        return;
    }

    try {
        const found = await obtenerAsignaturaPorId(id);
        if (!found) {
            res.status(404).json({ message: "Asignatura no encontrada" });
            return;
        }
        res.status(200).json(found);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function postAsignatura(req: Request, res: Response): Promise<void> {
    try {
        const created = await crearAsignatura(req.body);
        res.status(201).json(created);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function patchAsignatura(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de asignatura inválido" });
        return;
    }

    try {
        const updated = await actualizarAsignatura(id, req.body);
        if (!updated) {
            res.status(404).json({ message: "Asignatura no encontrada" });
            return;
        }
        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function deleteAsignatura(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de asignatura inválido" });
        return;
    }

    try {
        const deleted = await eliminarAsignatura(id);
        if (!deleted) {
            res.status(404).json({ message: "Asignatura no encontrada" });
            return;
        }
        res.status(200).json(deleted);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}