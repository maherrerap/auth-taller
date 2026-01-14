// DTO para el Login de usuarios
// Solo necesitamos email y password (no el nombre, porque ya está registrado)

import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
    // Email del usuario - se usa para identificar la cuenta
    @IsEmail({}, { message: 'El email debe tener un formato válido' })
    @IsNotEmpty({ message: 'El email es requerido' })
    email: string;

    // Contraseña del usuario - se comparará con la contraseña hasheada en la base de datos
    @IsString()
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
    @IsNotEmpty({ message: 'La contraseña es requerida' })
    password: string;
}

// Flujo de Login:
// 1. El usuario envía email y password usando este DTO
// 2. El servicio busca el usuario con findByEmail()
// 3. Se compara la contraseña enviada con la hasheada (usando bcrypt)
// 4. Si coincide, se genera y retorna el JWT Token
