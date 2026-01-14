import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { LoginDto } from 'src/auth/dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    /**
     * REGISTRO DE USUARIO
     * 1. Verificar que el email no exista
     * 2. Hashear la contraseña
     * 3. Crear el usuario
     * 4. Retornar usuario sin contraseña
     */
    async register(registerDto: RegisterDto) {
        const { name, email, password } = registerDto;

        // 1. Verificar si el email ya está registrado
        const existingUser = this.usersService.findByEmail(email);
        if (existingUser) {
            // ConflictException = Error 409 (el recurso ya existe)
            throw new ConflictException('El email ya está registrado');
        }

        // 2. Hashear la contraseña con bcrypt (10 rondas de salt)
        // Nunca guardamos contraseñas en texto plano por seguridad
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Crear el usuario usando el servicio de usuarios
        const newUser = this.usersService.create({
            name,
            email,
            password: hashedPassword,
            isActive: true,
            role: 'user',
        });

        // 4. Retornar el usuario sin la contraseña (por seguridad)
        // Usamos destructuring para extraer password y devolver el resto
        const { password: _, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
    }

    /**
     * LOGIN DEL USUARIO
     * 1. Busca usuario por email
     * 2. Verifica la contraseña
     * 3. Genera token JWT
     * 4. Retorna usuario y token
     */
    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;

        // 1. Buscar el usuario por email
        const user = this.usersService.findByEmail(email);
        if (!user) {
            // UnauthorizedException = Error 401 (no autorizado)
            throw new UnauthorizedException('Credenciales inválidas');
        }

        // 2. Verificar que la contraseña coincida con la hasheada
        // bcrypt.compare() compara la contraseña en texto plano con el hash
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        // 3. Generar el JWT Token
        // El payload contiene la información que se guardará en el token
        const payload = {
            sub: user.id,      // sub = subject (identificador del usuario)
            email: user.email,
            role: user.role,
        };
        const accessToken = this.jwtService.sign(payload);

        // 4. Retornar el usuario (sin password) y el token
        const { password: _, ...userWithoutPassword } = user;
        return {
            user: userWithoutPassword,
            accessToken,
        };
    }

    /**
     * OBTENER EL PERFIL
     * Se retorna la información del usuario autenticado
     */

    getProfile(userId: string) {
        const User = this.usersService.findById(userId);
        if (!User) {
            throw new UnauthorizedException('Credenciales inválidas');
        }

        const { password: _, ...userWithoutPassword } = User;
        return userWithoutPassword;

    }
}
