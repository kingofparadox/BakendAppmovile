import type {
    CrearAsignaturaDto,
    ActualizarAsignaturaDto,
    AsignaturaResponseDto,
} from "../shared/asignaturaShared/DtoAsignatura.js";
import {
    insertAsignatura,
    findAllAsignaturas,
    findAsignaturaById,
    findAsignaturaByNombre,
    updateAsignaturaById,
    deleteAsignaturaById,
} from "../repos/RepoAsignatura.js";

export function listarAsignaturas(): Promise<AsignaturaResponseDto[]> {
    return findAllAsignaturas();
}

export function obtenerAsignaturaPorId(
    id: number,
): Promise<AsignaturaResponseDto | null> {
    return findAsignaturaById(id);
}


export function obtenerAsignaturaPorNombre(
    nombre: string,
): Promise<AsignaturaResponseDto | null> {
    return findAsignaturaByNombre(nombre);
}


export async function crearAsignatura(
    dto: CrearAsignaturaDto,
): Promise<AsignaturaResponseDto> {
    const nombreLimpio = dto.nombre.trim();
    const existente = await findAsignaturaByNombre(nombreLimpio);
    if (existente) {
        throw new Error("Ya existe una asignatura con ese nombre");
    }
    return insertAsignatura({ ...dto, nombre: nombreLimpio });
}

export async function actualizarAsignatura(
    id: number,
    dto: ActualizarAsignaturaDto,
): Promise<AsignaturaResponseDto | null> {
    const actual = await findAsignaturaById(id);
    if (!actual) {
        return null;
    }

    if (dto.nombre !== undefined) {
        const nombreLimpio = dto.nombre.trim();
        const duplicada = await findAsignaturaByNombre(nombreLimpio);
        if (duplicada && duplicada.id !== id) {
            throw new Error("Ya existe otra asignatura con ese nombre");
        }
        return updateAsignaturaById(id, { ...dto, nombre: nombreLimpio });
    }

    return updateAsignaturaById(id, dto);
}

export function eliminarAsignatura(
    id: number,
): Promise<AsignaturaResponseDto | null> {
    return deleteAsignaturaById(id);
}