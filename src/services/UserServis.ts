import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import type {
    CrearRolDto,
    RolResponseDto,
    CrearUsuarioDto,
    ActualizarUsuarioDto,
    UsuarioResponseDto,
} from "../shared/userShared/DtoUserRol.js";
import {
    insertRol,
    findAllRoles,
    findRolById,
    findRolByNombre,
    deleteRolById,
} from "../repos/RepoRol.js";
import {
    insertUser,
    findAllUsers,
    findUserById,
    findUserByRut,
    findUserByCorreo,
    findUserAuthByCorreo,
    updateUserById,
    deleteUserById,
} from "../repos/RepoUser.js";

function hashPassword(plainPassword: string): string {
    const salt = randomBytes(16).toString("hex");
    const derivedKey = scryptSync(plainPassword, salt, 64).toString("hex");
    return `${salt}:${derivedKey}`;
}

export function verifyPassword(plainPassword: string, storedHash: string): boolean {
    const [salt, keyHex] = storedHash.split(":");
    if (!salt || !keyHex) return false;

    const keyBuffer = Buffer.from(keyHex, "hex");
    const derivedBuffer = scryptSync(plainPassword, salt, 64);
    if (keyBuffer.length !== derivedBuffer.length) return false;

    return timingSafeEqual(keyBuffer, derivedBuffer);
}

// --- ROLES ---

export function listarRoles(): Promise<RolResponseDto[]> {
    return findAllRoles();
}

export function obtenerRolPorId(id: number): Promise<RolResponseDto | null> {
    return findRolById(id);
}

export async function crearRol(dto: CrearRolDto): Promise<RolResponseDto> {
    const nombreLimpio = dto.nombre.trim();
    const existente = await findRolByNombre(nombreLimpio);
    if (existente) {
        throw new Error("Ya existe un rol con ese nombre");
    }
    return insertRol({ ...dto, nombre: nombreLimpio });
}

export function eliminarRol(id: number): Promise<RolResponseDto | null> {
    return deleteRolById(id);
}

// --- USUARIOS ---

export function listarUsuarios(): Promise<UsuarioResponseDto[]> {
    return findAllUsers();
}

export function obtenerUsuarioPorId(
    id: number,
): Promise<UsuarioResponseDto | null> {
    return findUserById(id);
}

export async function crearUsuario(
    dto: CrearUsuarioDto,
): Promise<UsuarioResponseDto> {
    const rolExiste = await findRolById(dto.rolId);
    if (!rolExiste) {
        throw new Error("El rol indicado no existe");
    }

    const [rutExiste, correoExiste] = await Promise.all([
        findUserByRut(dto.rut),
        findUserByCorreo(dto.correo),
    ]);

    if (rutExiste) {
        throw new Error("Ya existe un usuario registrado con ese RUT");
    }
    if (correoExiste) {
        throw new Error("Ya existe un usuario registrado con ese correo");
    }

    const hashedPassword = hashPassword(dto.password);
    return insertUser(dto, hashedPassword);
}

export async function actualizarUsuario(
    id: number,
    dto: ActualizarUsuarioDto,
): Promise<UsuarioResponseDto | null> {
    const actual = await findUserById(id);
    if (!actual) {
        return null;
    }

    if (dto.rolId !== undefined) {
        const rolExiste = await findRolById(dto.rolId);
        if (!rolExiste) {
            throw new Error("El rol indicado no existe");
        }
    }

    if (dto.correo !== undefined && dto.correo !== actual.correo) {
        const correoExiste = await findUserByCorreo(dto.correo);
        if (correoExiste) {
            throw new Error("Ese correo ya está en uso");
        }
    }

    if (dto.rut !== undefined && dto.rut !== actual.rut) {
        const rutExiste = await findUserByRut(dto.rut);
        if (rutExiste) {
            throw new Error("Ese RUT ya está en uso");
        }
    }

    const payload: ActualizarUsuarioDto = {
        ...dto,
        ...(dto.password !== undefined
            ? { password: hashPassword(dto.password) }
            : {}),
    };

    return updateUserById(id, payload);
}

export function eliminarUsuario(id: number): Promise<UsuarioResponseDto | null> {
    return deleteUserById(id);
}

export async function validarCredenciales(
    correo: string,
    plainPassword: string,
): Promise<UsuarioResponseDto | null> {
    const userAuth = await findUserAuthByCorreo(correo);
    if (!userAuth) {
        return null;
    }
    const ok = verifyPassword(plainPassword, userAuth.password);
    if (!ok) {
        return null;
    }
    return findUserById(userAuth.id);
}