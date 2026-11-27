import type {
    CrearRolDto,
    RolResponseDto,
    CrearUsuarioDto,
    ActualizarUsuarioDto,
    UsuarioResponseDto,
} from "./DtoUserRol.js";
import type { rol,  users } from "../../data/esquema.js";

type Rolinsert=typeof rol.$inferInsert;
type RolSelect = typeof rol.$inferSelect;
type UserInsert= typeof users.$inferInsert;
type UserSelect= typeof users.$inferSelect;

export function toRolInsert(dto:CrearRolDto): Rolinsert{
    return{
        nombre:dto.nombre
    };
}

export function toRolResponseDto(row:RolSelect): RolResponseDto{
    return{
        id:row.id,
        nombre:row.nombre
    };
}

//_____user______

export function toUserInsert(dto:CrearUsuarioDto, hasPas:string):UserInsert{
    return{
        nombre:dto.nombre,
        snombre:dto.snombre??null,
        apellido:dto.apellido,
        sapellido:dto.sapellido??null,
        rut:dto.rut,
        password:hasPas,
        rolId:dto.rolId,
        correo:dto.correo
    }
}

export function toUserUpdate(dto: ActualizarUsuarioDto): Partial<UserInsert> {
    const data: Partial<UserInsert> = {};

    if (dto.nombre !== undefined) data.nombre = dto.nombre;
    if (dto.snombre !== undefined) data.snombre = dto.snombre;
    if (dto.apellido !== undefined) data.apellido = dto.apellido;
    if (dto.sapellido !== undefined) data.sapellido = dto.sapellido;
    if (dto.rut !== undefined) data.rut = dto.rut;
    if (dto.password !== undefined) data.password = dto.password;
    if (dto.rolId !== undefined) data.rolId = dto.rolId;
    if (dto.correo!==undefined) data.correo=dto.correo;
    return data;
}

export function toUsuarioResponseDto(row: UserSelect ,  rol:string): UsuarioResponseDto {
    return {
        id: row.id,
        nombre: row.nombre,
        snombre: row.snombre,
        apellido: row.apellido,
        sapellido: row.sapellido,
        rut: row.rut,
        rolId: rol,
        correo: row.correo,
    };
}