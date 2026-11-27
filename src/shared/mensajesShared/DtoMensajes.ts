export interface RespuestaChat {
    id: string;
    autorId: number;
    texto: string;
    enviadoEn: string;
}

export interface MensajeChat {
    id: string;
    autorId: number;
    texto: string;
    enviadoEn: string;
    respuestas?: RespuestaChat[];
}

export interface CrearMensajeHiloDto {
    cursoId: number;
    remitenteId: number;
    profesorId: number;
    chats?: MensajeChat[];
}

export interface ActualizarMensajeHiloDto {
    chats?: MensajeChat[];
}

export interface MensajeHiloResponseDto {
    id: number;
    cursoId: number;
    remitenteId: number;
    profesorId: number;
    chats: MensajeChat[];
}