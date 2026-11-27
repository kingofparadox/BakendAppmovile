import type{mensajes}from "../../data/esquema.js"
import type{CrearMensajeHiloDto,
    ActualizarMensajeHiloDto,
    MensajeHiloResponseDto}from "./DtoMensajes.js"

type MensajeInsert = typeof mensajes.$inferInsert;
type MensajeSelect = typeof mensajes.$inferSelect;

// --- MENSAJES ---

export function toMensajeHiloInsert(dto: CrearMensajeHiloDto): MensajeInsert {
    return {
        cursoId: dto.cursoId,
        remitenteId: dto.remitenteId,
        profesorId: dto.profesorId,
        chats: dto.chats ?? [],
    };
}

export function toMensajeHiloUpdate(
    dto: ActualizarMensajeHiloDto,
): Partial<MensajeInsert> {
    const data: Partial<MensajeInsert> = {};
    if (dto.chats !== undefined) data.chats = dto.chats;
    return data;
}

export function toMensajeHiloResponseDto(
    row: MensajeSelect,
): MensajeHiloResponseDto {
    return {
        id: row.id,
        cursoId: row.cursoId,
        remitenteId: row.remitenteId,
        profesorId: row.profesorId,
        chats: row.chats,
    };
}