CREATE TABLE "Asignaturas" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" text NOT NULL,
	CONSTRAINT "Asignaturas_nombre_unique" UNIQUE("nombre")
);
--> statement-breakpoint
CREATE TABLE "curso" (
	"id" serial PRIMARY KEY NOT NULL,
	"codigo" text NOT NULL,
	"id_asignatura" integer NOT NULL,
	"id_Profesor" integer NOT NULL,
	"contenido" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"estudiantes" jsonb DEFAULT '[]'::jsonb NOT NULL,
	CONSTRAINT "curso_codigo_unique" UNIQUE("codigo")
);
--> statement-breakpoint
CREATE TABLE "mensajes" (
	"id" serial PRIMARY KEY NOT NULL,
	"curso_id" integer NOT NULL,
	"remitente_id" integer NOT NULL,
	"profesor_id" integer NOT NULL,
	"chats" jsonb DEFAULT '[]'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "roles" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombreRol" text NOT NULL,
	CONSTRAINT "roles_nombreRol_unique" UNIQUE("nombreRol")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" text NOT NULL,
	"snombre" text,
	"apellido" text NOT NULL,
	"sapellido" text,
	"rut" text NOT NULL,
	"password" text NOT NULL,
	"rol_id" integer NOT NULL,
	"correo" text NOT NULL,
	CONSTRAINT "users_rut_unique" UNIQUE("rut"),
	CONSTRAINT "users_correo_unique" UNIQUE("correo")
);
--> statement-breakpoint
ALTER TABLE "curso" ADD CONSTRAINT "curso_id_asignatura_Asignaturas_id_fk" FOREIGN KEY ("id_asignatura") REFERENCES "public"."Asignaturas"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "curso" ADD CONSTRAINT "curso_id_Profesor_users_id_fk" FOREIGN KEY ("id_Profesor") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mensajes" ADD CONSTRAINT "mensajes_curso_id_curso_id_fk" FOREIGN KEY ("curso_id") REFERENCES "public"."curso"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mensajes" ADD CONSTRAINT "mensajes_remitente_id_users_id_fk" FOREIGN KEY ("remitente_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mensajes" ADD CONSTRAINT "mensajes_profesor_id_users_id_fk" FOREIGN KEY ("profesor_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_rol_id_roles_id_fk" FOREIGN KEY ("rol_id") REFERENCES "public"."roles"("id") ON DELETE restrict ON UPDATE no action;