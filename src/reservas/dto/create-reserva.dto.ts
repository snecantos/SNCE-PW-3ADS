export class CreateReservaDto {
  fecha!: string;
  hora!: string;
  cantidad_personas!: number;
  estado!: string;

  usuario_id!: number;
  mesa_id!: number;
}