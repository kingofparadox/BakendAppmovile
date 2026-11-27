export interface CrearCursoDto {
    codigo: string;
    idAsignatura: number;
    profesorId: number;
    contenido?: unknown[];
    estudiantes?: number[];
}

export interface ActualizarCursoDto {
    codigo?: string;
    idAsignatura?: number;
    profesorId?: number;
    contenido?: unknown[];
    estudiantes?: number[];
}

export interface CursoResponseDto {
    id: number;
    codigo: string;
    idAsignatura: number;
    profesorId: number;
    contenido: unknown[];
    estudiantes: number[];
}