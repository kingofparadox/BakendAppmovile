import type { Request, Response } from "express";
import {
    listarMensajesPorCurso,
    obtenerMensajeHiloPorId,
    crearMensajeHilo,
    actualizarMensajeHilo,
    agregarMensajeAChat,
    eliminarMensajeHilo,
} from "../services/MesajeService.js";

function parseId(rawId: string|string[] | undefined): number | null {
    if (!rawId) return null;
    const id = Number(rawId);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : "Error interno del servidor";
}

export async function getMensajesPorCurso(
    req: Request,
    res: Response,
): Promise<void> {
    const cursoId = parseId(req.params.cursoId);
    if (!cursoId) {
        res.status(400).json({ message: "ID de curso inválido" });
        return;
    }

    try {
        const data = await listarMensajesPorCurso(cursoId);
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function getMensajeHiloById(
    req: Request,
    res: Response,
): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de hilo inválido" });
        return;
    }

    try {
        const found = await obtenerMensajeHiloPorId(id);
        if (!found) {
            res.status(404).json({ message: "Hilo de mensajes no encontrado" });
            return;
        }
        res.status(200).json(found);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function postMensajeHilo(
    req: Request,
    res: Response,
): Promise<void> {
    try {
        const created = await crearMensajeHilo(req.body);
        res.status(201).json(created);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function patchMensajeHilo(
    req: Request,
    res: Response,
): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de hilo inválido" });
        return;
    }

    try {
        const updated = await actualizarMensajeHilo(id, req.body);
        if (!updated) {
            res.status(404).json({ message: "Hilo de mensajes no encontrado" });
            return;
        }
        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function postMensajeAChat(
    req: Request,
    res: Response,
): Promise<void> {
    const hiloId = parseId(req.params.id);
    if (!hiloId) {
        res.status(400).json({ message: "ID de hilo inválido" });
        return;
    }

    try {
        const updated = await agregarMensajeAChat(hiloId, req.body);
        if (!updated) {
            res.status(404).json({ message: "Hilo de mensajes no encontrado" });
            return;
        }
        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function deleteMensajeHilo(
    req: Request,
    res: Response,
): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de hilo inválido" });
        return;
    }

    try {
        const deleted = await eliminarMensajeHilo(id);
        if (!deleted) {
            res.status(404).json({ message: "Hilo de mensajes no encontrado" });
            return;
        }
        res.status(200).json(deleted);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}