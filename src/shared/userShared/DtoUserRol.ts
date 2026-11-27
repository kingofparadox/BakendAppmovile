// --- ROLES ---

export interface CrearRolDto {
    nombre: string;
}

export interface RolResponseDto {
    id: number;
    nombre: string;
}

// --- USUARIOS ---

export interface CrearUsuarioDto {
    nombre: string;
    snombre?: string | null;
    apellido: string;
    sapellido?: string | null;
    rut: string;
    password: string;
    rolId: number;
    correo:string;
}

export interface ActualizarUsuarioDto {
    nombre?: string;
    snombre?: string | null;
    apellido?: string;
    sapellido?: string | null;
    rut?: string;
    password?: string;
    rolId?: number;
    correo?: string;
}

// Sin password para no exponerla hacia afuera / app mobile
export interface UsuarioResponseDto {
    id: number;
    nombre: string;
    snombre: string | null;
    apellido: string;
    sapellido: string | null;
    rut: string;
    rolId: string;
    correo: string
}

export interface login{
    correo:string;
    password:string
}