import { eq } from "drizzle-orm";
import { db } from "../data/ConexionModo.js";
import { rol, users } from "../data/esquema.js";
import type {
  CrearUsuarioDto,
  ActualizarUsuarioDto,
  UsuarioResponseDto,
} from "../shared/userShared/DtoUserRol.js";
import {
  toUserInsert,
  toUserUpdate,
  toUsuarioResponseDto,
} from "../shared/userShared/MapperUserRol.js";

type UserRow = typeof users.$inferSelect;

export async function insertUser(
  dto: CrearUsuarioDto,
  hasPas: string,
): Promise<UsuarioResponseDto> {
  const [created] = await db
    .insert(users)
    .values(toUserInsert(dto, hasPas))
    .returning();

  if (!created) {
    throw new Error("No se pudo crear el usuario");
  }

  const found = await findUserById(created.id);
  if (!found) {
    throw new Error("No se pudo recuperar el usuario creado");
  }

  return found;
}

export async function findAllUsers(): Promise<UsuarioResponseDto[]> {
  const rows = await db
    .select({
      user: users,
      rolNombre: rol.nombre,
    })
    .from(users)
    .innerJoin(rol, eq(users.rolId, rol.id));

  return rows.map(({ user, rolNombre }) => toUsuarioResponseDto(user, rolNombre));
}

export async function findUserById(id: number): Promise<UsuarioResponseDto | null> {
  const [row] = await db
    .select({
      user: users,
      rolNombre: rol.nombre,
    })
    .from(users)
    .innerJoin(rol, eq(users.rolId, rol.id))
    .where(eq(users.id, id));

  return row ? toUsuarioResponseDto(row.user, row.rolNombre) : null;
}

export async function findUserByRut(rut: string): Promise<UsuarioResponseDto | null> {
  const [row] = await db
    .select({
      user: users,
      rolNombre: rol.nombre,
    })
    .from(users)
    .innerJoin(rol, eq(users.rolId, rol.id))
    .where(eq(users.rut, rut));

  return row ? toUsuarioResponseDto(row.user, row.rolNombre) : null;
}

export async function findUserByCorreo(
  correo: string,
): Promise<UsuarioResponseDto | null> {
  const [row] = await db
    .select({
      user: users,
      rolNombre: rol.nombre,
    })
    .from(users)
    .innerJoin(rol, eq(users.rolId, rol.id))
    .where(eq(users.correo, correo));

  return row ? toUsuarioResponseDto(row.user, row.rolNombre) : null;
}

export async function findUserAuthByCorreo(correo: string): Promise<UserRow | null> {
  const [found] = await db.select().from(users).where(eq(users.correo, correo));
  return found ?? null;
}

export async function updateUserById(
  id: number,
  dto: ActualizarUsuarioDto,
): Promise<UsuarioResponseDto | null> {
  const patch = toUserUpdate(dto);
  const [updated] = await db
    .update(users)
    .set(patch)
    .where(eq(users.id, id))
    .returning();

  if (!updated) {
    return null;
  }

  return findUserById(updated.id);
}

export async function deleteUserById(id: number): Promise<UsuarioResponseDto | null> {
  const existing = await findUserById(id);
  if (!existing) {
    return null;
  }

  const [deleted] = await db.delete(users).where(eq(users.id, id)).returning();
  return deleted ? existing : null;
}