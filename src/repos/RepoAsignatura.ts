import { eq } from "drizzle-orm";
import { db } from "../data/ConexionModo.js";
import { Asignaruta } from "../data/esquema.js";
import type {
    CrearAsignaturaDto,
    ActualizarAsignaturaDto,
} from "../shared/asignaturaShared/DtoAsignatura.js";
import {
    toAsignaturaInsert,
    toAsignaturaUpdate,
    toAsignaturaResponseDto,
} from "../shared/asignaturaShared/MapperAsignatura.js";

export async function insertAsignatura(dto: CrearAsignaturaDto) {
    const [created] = await db
        .insert(Asignaruta)
        .values(toAsignaturaInsert(dto))
        .returning();
    if (!created) {
        throw new Error("No se pudo crear la asignatura");
    }
    return toAsignaturaResponseDto(created);
}

export async function findAllAsignaturas() {
    const rows = await db.select().from(Asignaruta);
    return rows.map(toAsignaturaResponseDto);
}

export async function findAsignaturaById(id: number) {
    const [found] = await db
        .select()
        .from(Asignaruta)
        .where(eq(Asignaruta.id, id));
    return found ? toAsignaturaResponseDto(found) : null;
}

export async function findAsignaturaByNombre(nombre: string) {
    const [found] = await db
        .select()
        .from(Asignaruta)
        .where(eq(Asignaruta.nombre, nombre));
    return found ? toAsignaturaResponseDto(found) : null;
}

export async function updateAsignaturaById(
    id: number,
    dto: ActualizarAsignaturaDto,
) {
    const [updated] = await db
        .update(Asignaruta)
        .set(toAsignaturaUpdate(dto))
        .where(eq(Asignaruta.id, id))
        .returning();
    return updated ? toAsignaturaResponseDto(updated) : null;
}

export async function deleteAsignaturaById(id: number) {
    const [deleted] = await db
        .delete(Asignaruta)
        .where(eq(Asignaruta.id, id))
        .returning();
    return deleted ? toAsignaturaResponseDto(deleted) : null;
}