import type {
    CrearMensajeHiloDto,
    ActualizarMensajeHiloDto,
    MensajeHiloResponseDto,
    MensajeChat,
} from "../shared/mensajesShared/DtoMensajes.js";
import {
    insertMensajeHilo,
    findMensajesByCursoId,
    findMensajeHiloById,
    updateMensajeHiloById,
    deleteMensajeHiloById,
} from "../repos/RepoMensaje.js";
import { findCursoById } from "../repos/RepoCurso.js";

export function listarMensajesPorCurso(
    cursoId: number,
): Promise<MensajeHiloResponseDto[]> {
    return findMensajesByCursoId(cursoId);
}

export function obtenerMensajeHiloPorId(
    id: number,
): Promise<MensajeHiloResponseDto | null> {
    return findMensajeHiloById(id);
}

export async function crearMensajeHilo(
    dto: CrearMensajeHiloDto,
): Promise<MensajeHiloResponseDto> {
    const cursoExiste = await findCursoById(dto.cursoId);
    if (!cursoExiste) {
        throw new Error("El curso indicado no existe");
    }
    return insertMensajeHilo(dto);
}

export async function actualizarMensajeHilo(
    id: number,
    dto: ActualizarMensajeHiloDto,
): Promise<MensajeHiloResponseDto | null> {
    const actual = await findMensajeHiloById(id);
    if (!actual) {
        return null;
    }
    return updateMensajeHiloById(id, dto);
}

export async function agregarMensajeAChat(
    hiloId: number,
    nuevoMensaje: MensajeChat,
): Promise<MensajeHiloResponseDto | null> {
    const actual = await findMensajeHiloById(hiloId);
    if (!actual) {
        return null;
    }

    const chatsActuales = Array.isArray(actual.chats) ? actual.chats : [];
    return updateMensajeHiloById(hiloId, {
        chats: [...chatsActuales, nuevoMensaje],
    });
}

export function eliminarMensajeHilo(
    id: number,
): Promise<MensajeHiloResponseDto | null> {
    return deleteMensajeHiloById(id);
}