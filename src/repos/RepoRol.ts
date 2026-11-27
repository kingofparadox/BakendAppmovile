import { eq } from "drizzle-orm";
import { db } from "../data/ConexionModo.js";
import { rol } from "../data/esquema.js";
import type { CrearRolDto, RolResponseDto } from "../shared/userShared/DtoUserRol.js";
import { toRolInsert, toRolResponseDto } from "../shared/userShared/MapperUserRol.js";

export async function insertRol(dto: CrearRolDto): Promise<RolResponseDto> {
  const [created] = await db.insert(rol).values(toRolInsert(dto)).returning();
  if (!created) {
    throw new Error("No se pudo crear el rol");
  }
  return toRolResponseDto(created);
}

export async function findAllRoles(): Promise<RolResponseDto[]> {
  const rows = await db.select().from(rol);
  return rows.map(toRolResponseDto);
}

export async function findRolById(id: number): Promise<RolResponseDto | null> {
  const [found] = await db.select().from(rol).where(eq(rol.id, id));
  return found ? toRolResponseDto(found) : null;
}

export async function findRolByNombre(nombre: string): Promise<RolResponseDto | null> {
  const [found] = await db.select().from(rol).where(eq(rol.nombre, nombre));
  return found ? toRolResponseDto(found) : null;
}

export async function deleteRolById(id: number): Promise<RolResponseDto | null> {
  const [deleted] = await db.delete(rol).where(eq(rol.id, id)).returning();
  return deleted ? toRolResponseDto(deleted) : null;
}