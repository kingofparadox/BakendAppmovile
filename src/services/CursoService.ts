import type {
    CrearCursoDto,
    ActualizarCursoDto,
    CursoResponseDto,
} from "../shared/cursoShared/DtoCurso.js";
import {
    insertCurso,
    findAllCursos,
    findCursoById,
    findCursoByCodigo,
    findCursosByAsignaturaId,
    findCursosByProfesorId,
    updateCursoById,
    deleteCursoById,
} from "../repos/RepoCurso.js";
import { findAsignaturaById } from "../repos/RepoAsignatura.js";
import { findUserById } from "../repos/RepoUser.js";

export function listarCursos(): Promise<CursoResponseDto[]> {
    return findAllCursos();
}

export function obtenerCursoPorId(id: number): Promise<CursoResponseDto | null> {
    return findCursoById(id);
}

export function obtenerCursoPorCodigo(codigo: string): Promise<CursoResponseDto | null> {
    return findCursoByCodigo(codigo);
}
export function listarCursosPorAsignatura(
    idAsignatura: number,
): Promise<CursoResponseDto[]> {
    return findCursosByAsignaturaId(idAsignatura);
}

export function listarCursosPorProfesor(
    profesorId: number,
): Promise<CursoResponseDto[]> {
    return findCursosByProfesorId(profesorId);
}

export async function crearCurso(dto: CrearCursoDto): Promise<CursoResponseDto> {
    const [asignatura, profesor] = await Promise.all([
        findAsignaturaById(dto.idAsignatura),
        findUserById(dto.profesorId),
    ]);

    if (!asignatura) {
        throw new Error("La asignatura indicada no existe");
    }
    if (!profesor) {
        throw new Error("El profesor indicado no existe");
    }

    return insertCurso(dto);
}

export async function actualizarCurso(
    id: number,
    dto: ActualizarCursoDto,
): Promise<CursoResponseDto | null> {
    const actual = await findCursoById(id);
    if (!actual) {
        return null;
    }

    if (dto.idAsignatura !== undefined) {
        const asignatura = await findAsignaturaById(dto.idAsignatura);
        if (!asignatura) {
            throw new Error("La asignatura indicada no existe");
        }
    }

    if (dto.profesorId !== undefined) {
        const profesor = await findUserById(dto.profesorId);
        if (!profesor) {
            throw new Error("El profesor indicado no existe");
        }
    }

    return updateCursoById(id, dto);
}

export async function matricularEstudiante(
    cursoId: number,
    estudianteId: number,
): Promise<CursoResponseDto | null> {
    const [cursoActual, estudiante] = await Promise.all([
        findCursoById(cursoId),
        findUserById(estudianteId),
    ]);

    if (!cursoActual) {
        return null;
    }
    if (!estudiante) {
        throw new Error("El usuario/estudiante indicado no existe");
    }

    const estudiantesActuales = Array.isArray(cursoActual.estudiantes)
        ? cursoActual.estudiantes
        : [];

    if (estudiantesActuales.includes(estudianteId)) {
        return cursoActual;
    }

    return updateCursoById(cursoId, {
        estudiantes: [...estudiantesActuales, estudianteId],
    });
}

export function eliminarCurso(id: number): Promise<CursoResponseDto | null> {
    return deleteCursoById(id);
}