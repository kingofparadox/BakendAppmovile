export interface CrearAsignaturaDto {
    nombre: string;
}

export interface ActualizarAsignaturaDto {
    nombre?: string;
}

export interface AsignaturaResponseDto {
    id: number;
    nombre: string;
}