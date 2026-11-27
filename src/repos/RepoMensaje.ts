import { eq } from "drizzle-orm";
import { db } from "../data/ConexionModo.js";
import { mensajes } from "../data/esquema.js";
import type {
    CrearMensajeHiloDto,
    ActualizarMensajeHiloDto,
} from "../shared/mensajesShared/DtoMensajes.js";
import {
    toMensajeHiloInsert,
    toMensajeHiloUpdate,
    toMensajeHiloResponseDto,
} from "../shared/mensajesShared/MapperMesaje.js";

export async function insertMensajeHilo(dto: CrearMensajeHiloDto) {
    const [created] = await db
        .insert(mensajes)
        .values(toMensajeHiloInsert(dto))
        .returning();
    if(!created){
        throw new Error("error al crear mensaje")
    }
    return toMensajeHiloResponseDto(created);
}

export async function findMensajesByCursoId(cursoId: number) {
    const rows = await db
        .select()
        .from(mensajes)
        .where(eq(mensajes.cursoId, cursoId));
    return rows.map(toMensajeHiloResponseDto);
}

export async function findMensajeHiloById(id: number) {
    const [found] = await db.select().from(mensajes).where(eq(mensajes.id, id));
    return found ? toMensajeHiloResponseDto(found) : null;
}

export async function updateMensajeHiloById(
    id: number,
    dto: ActualizarMensajeHiloDto,
) {
    const [updated] = await db
        .update(mensajes)
        .set(toMensajeHiloUpdate(dto))
        .where(eq(mensajes.id, id))
        .returning();
    return updated ? toMensajeHiloResponseDto(updated) : null;
}

export async function deleteMensajeHiloById(id: number) {
    const [deleted] = await db
        .delete(mensajes)
        .where(eq(mensajes.id, id))
        .returning();
    return deleted ? toMensajeHiloResponseDto(deleted) : null;
}