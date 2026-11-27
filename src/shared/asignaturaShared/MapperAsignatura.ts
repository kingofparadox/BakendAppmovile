import type{Asignaruta}from "../../data/esquema.js"

import type {
CrearAsignaturaDto,ActualizarAsignaturaDto,AsignaturaResponseDto 
}from "./DtoAsignatura.js";

type AsignaturaInsert = typeof Asignaruta.$inferInsert;
type AsignaturaSelect = typeof Asignaruta.$inferSelect;


export function toAsignaturaInsert(dto: CrearAsignaturaDto): AsignaturaInsert {
    return {
        nombre: dto.nombre,
    };
}

export function toAsignaturaUpdate(
    dto: ActualizarAsignaturaDto,
): Partial<AsignaturaInsert> {
    const data: Partial<AsignaturaInsert> = {};
    if (dto.nombre !== undefined) data.nombre = dto.nombre;
    return data;
}

export function toAsignaturaResponseDto(
    row: AsignaturaSelect,
): AsignaturaResponseDto {
    return {
        id: row.id,
        nombre: row.nombre,
    };
}