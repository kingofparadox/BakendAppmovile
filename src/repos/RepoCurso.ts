import { eq } from "drizzle-orm";
import { db } from "../data/ConexionModo.js";
import { curso } from "../data/esquema.js";
import type {
    CrearCursoDto,
    ActualizarCursoDto,
} from "../shared/cursoShared/DtoCurso.js";
import {
    toCursoInsert,
    toCursoUpdate,
    toCursoResponseDto,
} from "../shared/cursoShared/MapperCurso.js";

export async function insertCurso(dto: CrearCursoDto) {
    const [created] = await db
        .insert(curso)
        .values(toCursoInsert(dto))
        .returning();
    if(!created){
        throw new Error("error al crear insert")
    }
    return toCursoResponseDto(created);
}

export async function findAllCursos() {
    const rows = await db.select().from(curso);
    return rows.map(toCursoResponseDto);
}

export async function findCursoById(id: number) {
    const [found] = await db.select().from(curso).where(eq(curso.id, id));
    return found ? toCursoResponseDto(found) : null;
}

export async function findCursoByCodigo(codigo: string) {
    const [found] = await db.select().from(curso).where(eq(curso.codigo, codigo));
    return found ? toCursoResponseDto(found) : null;
}



export async function findCursosByAsignaturaId(idAsignatura: number) {
    const rows = await db
        .select()
        .from(curso)
        .where(eq(curso.idAsignatura, idAsignatura));
    return rows.map(toCursoResponseDto);
}

export async function findCursosByProfesorId(profesorId: number) {
    const rows = await db
        .select()
        .from(curso)
        .where(eq(curso.profesor, profesorId));
    return rows.map(toCursoResponseDto);
}

export async function updateCursoById(id: number, dto: ActualizarCursoDto) {
    const [updated] = await db
        .update(curso)
        .set(toCursoUpdate(dto))
        .where(eq(curso.id, id))
        .returning();
    return updated ? toCursoResponseDto(updated) : null;
}

export async function deleteCursoById(id: number) {
    const [deleted] = await db
        .delete(curso)
        .where(eq(curso.id, id))
        .returning();
    return deleted ? toCursoResponseDto(deleted) : null;
}