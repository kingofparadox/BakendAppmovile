import type {curso}from "../../data/esquema.js"
import type{
    CrearCursoDto,
    ActualizarCursoDto,
    CursoResponseDto
}from "./DtoCurso.js"



type CursoInsert = typeof curso.$inferInsert;
type CursoSelect = typeof curso.$inferSelect;

export function toCursoInsert(dto: CrearCursoDto): CursoInsert {
    return {
        codigo: dto.codigo,
        idAsignatura: dto.idAsignatura,
        profesor: dto.profesorId,
        contenido: dto.contenido ?? [],
        estudiantes: dto.estudiantes ?? [],
    };
}

export function toCursoUpdate(dto: ActualizarCursoDto): Partial<CursoInsert> {
    const data: Partial<CursoInsert> = {};
    if (dto.codigo !== undefined) data.codigo = dto.codigo;
    if (dto.idAsignatura !== undefined) data.idAsignatura = dto.idAsignatura;
    if (dto.profesorId !== undefined) data.profesor = dto.profesorId;
    if (dto.contenido !== undefined) data.contenido = dto.contenido;
    if (dto.estudiantes !== undefined) data.estudiantes = dto.estudiantes;
    return data;
}

export function toCursoResponseDto(row: CursoSelect): CursoResponseDto {
    return {
        id: row.id,
        codigo: row.codigo,
        idAsignatura: row.idAsignatura,
        profesorId: row.profesor,
        contenido: row.contenido,
        estudiantes: row.estudiantes,
    };
}
