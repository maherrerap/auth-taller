// DTO (Data Transfer Object) - Define la estructura de datos que el cliente envía al servidor
// En este caso, los datos necesarios para registrar un nuevo usuario

// Importamos los decoradores de class-validator para validar los datos de entrada
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
    // @IsString() - Valida que el valor sea una cadena de texto
    // @IsNotEmpty() - Valida que el campo no esté vacío
    @IsString()
    @IsNotEmpty({ message: 'El nombre es requerido' })
    name: string;

    // @IsEmail() - Valida que el formato sea un email válido (ej: usuario@dominio.com)
    // @IsNotEmpty() - Valida que el campo no esté vacío
    @IsEmail({}, { message: 'El email debe tener un formato válido' })
    @IsNotEmpty({ message: 'El email es requerido' })
    email: string;

    // @MinLength(6) - Valida que la contraseña tenga al menos 6 caracteres
    // @IsNotEmpty() - Valida que el campo no esté vacío
    @IsString()
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
    @IsNotEmpty({ message: 'La contraseña es requerida' })
    password: string;
}

// Nota: No incluimos id, createdAt, updatedAt, isActive ni role
// porque estos campos se generan automáticamente en el servicio
