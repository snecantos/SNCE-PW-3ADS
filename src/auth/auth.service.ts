import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';

import { UsuariosService } from '../usuarios/usuarios.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {

  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {

    const usuario = await this.usuariosService.findByEmail(
      loginDto.email,
    );

    if (!usuario) {
      throw new UnauthorizedException(
        'Usuario no encontrado',
      );
    }
    const passwordValida = await bcrypt.compare(
      loginDto.password,
      usuario.password,
    );

    if (!passwordValida) {
      throw new UnauthorizedException(
       'Contraseña incorrecta',
     );
   }

    const payload = {
      sub: usuario.id,
      email: usuario.email,
      tipo_usuario: usuario.tipo_usuario,
    };

    const { password, ...usuarioSinPassword } = usuario;

     return {
      access_token: this.jwtService.sign(payload),
      usuario: usuarioSinPassword,
    };
  }

}