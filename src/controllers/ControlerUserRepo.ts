import type { Request, Response } from "express";
import {
    listarRoles,
    obtenerRolPorId,
    crearRol,
    eliminarRol,
    listarUsuarios,
    obtenerUsuarioPorId,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario,
    validarCredenciales,
} from "../services/UserServis.js";



function parseId(rawId: string | string[] | undefined): number | null {
    const value = Array.isArray(rawId) ? rawId[0] : rawId;
    if (!value) return null;
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}
function getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : "Error interno del servidor";
}

// --- ROLES ---

export async function getRoles(_req: Request, res: Response): Promise<void> {
    try {
        const data = await listarRoles();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function getRolById(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de rol inválido" });
        return;
    }

    try {
        const found = await obtenerRolPorId(id);
        if (!found) {
            res.status(404).json({ message: "Rol no encontrado" });
            return;
        }
        res.status(200).json(found);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function postRol(req: Request, res: Response): Promise<void> {
    try {
        const created = await crearRol(req.body);
        res.status(201).json(created);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function deleteRol(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de rol inválido" });
        return;
    }

    try {
        const deleted = await eliminarRol(id);
        if (!deleted) {
            res.status(404).json({ message: "Rol no encontrado" });
            return;
        }
        res.status(200).json(deleted);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

// --- USUARIOS ---

export async function getUsuarios(_req: Request, res: Response): Promise<void> {
    try {
        const data = await listarUsuarios();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function getUsuarioById(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de usuario inválido" });
        return;
    }

    try {
        const found = await obtenerUsuarioPorId(id);
        if (!found) {
            res.status(404).json({ message: "Usuario no encontrado" });
            return;
        }
        res.status(200).json(found);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function postUsuario(req: Request, res: Response): Promise<void> {
    try {
        const created = await crearUsuario(req.body);
        res.status(201).json(created);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function patchUsuario(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de usuario inválido" });
        return;
    }

    try {
        const updated = await actualizarUsuario(id, req.body);
        if (!updated) {
            res.status(404).json({ message: "Usuario no encontrado" });
            return;
        }
        res.status(200).json(updated);
    } catch (error) {
        res.status(400).json({ message: getErrorMessage(error) });
    }
}

export async function deleteUsuario(req: Request, res: Response): Promise<void> {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ message: "ID de usuario inválido" });
        return;
    }

    try {
        const deleted = await eliminarUsuario(id);
        if (!deleted) {
            res.status(404).json({ message: "Usuario no encontrado" });
            return;
        }
        res.status(200).json(deleted);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}

export async function postLogin(req: Request, res: Response): Promise<void> {
    const { correo, password } = req.body ?? {};
    if (typeof correo !== "string" || typeof password !== "string") {
        res.status(400).json({ message: "Correo y contraseña requeridos" });
        return;
    }

    try {
        const user = await validarCredenciales(correo, password);
        if (!user) {
            res.status(401).json({ message: "Credenciales inválidas" });
            return;
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: getErrorMessage(error) });
    }
}