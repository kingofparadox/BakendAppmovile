import{
    pgTable,
    serial,
    text,
    integer,
    jsonb
}from 'drizzle-orm/pg-core'
import id from 'zod/v4/locales/id.cjs';
import { type MensajeChat } from '../shared/mensajesShared/DtoMensajes.js'


export const rol=pgTable("roles",{
    id:serial("id").primaryKey(),
    nombre:text("nombreRol").notNull().unique()
});

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    nombre: text("nombre").notNull(),
    snombre: text("snombre"),
    apellido: text("apellido").notNull(),
    sapellido: text("sapellido"),
    rut: text("rut").notNull().unique(),
    password: text("password").notNull(),
    rolId: integer("rol_id")
        .notNull()
        .references(() => rol.id, { onDelete: "restrict" }),
    correo: text("correo").notNull().unique()
});

export const Asignaruta=pgTable("Asignaturas",{
    id :serial ("id").primaryKey(),
    nombre: text("nombre").notNull().unique()
    
});

export const curso=pgTable("curso",{
    id: serial("id").primaryKey(),
    codigo: text("codigo").notNull().unique(),
    idAsignatura: integer("id_asignatura").notNull()
        .references(()=>Asignaruta.id,{onDelete:"restrict"}),
    profesor: integer ("id_Profesor").notNull()
        .references(()=>users.id,{onDelete:"restrict"}),
    contenido: jsonb("contenido").$type<unknown[]>().notNull().default([]),
    estudiantes: jsonb("estudiantes").$type<number[]>().notNull().default([])
})

export const mensajes = pgTable("mensajes", {
    id: serial("id").primaryKey(),
    cursoId: integer("curso_id")
        .notNull()
        .references(() => curso.id, { onDelete: "cascade" }),
    remitenteId: integer("remitente_id")
        .notNull()
        .references(() => users.id, { onDelete: "restrict" }),
    profesorId: integer("profesor_id")
        .notNull()
        .references(() => users.id, { onDelete: "restrict" }),
    chats: jsonb("chats").$type<MensajeChat[]>().notNull().default([]),
});