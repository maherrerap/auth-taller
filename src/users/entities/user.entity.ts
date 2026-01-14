// Importamos los decoradores de TypeORM para definir la entidad y sus columnas
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

// @Entity() - Decorador que marca esta clase como una entidad de base de datos
// TypeORM creará una tabla llamada 'users' basada en esta clase
@Entity('users')
export class User {
    // @PrimaryGeneratedColumn('uuid') - Define la columna como clave primaria
    // 'uuid' genera automáticamente un identificador único universal para cada registro
    // Ejemplo de UUID: "550e8400-e29b-41d4-a716-446655440000"
    @PrimaryGeneratedColumn('uuid')
    id: string;

    // @Column() - Decorador que define una columna regular en la tabla
    // Esta columna almacenará el nombre completo del usuario
    @Column()
    name: string;

    // @Column({ unique: true }) - Define una columna con restricción de unicidad
    // No pueden existir dos usuarios con el mismo email en la base de datos
    // Esto es importante para el login ya que el email será el identificador único
    @Column({ unique: true })
    email: string;

    // @Column() - Columna para almacenar la contraseña del usuario
    // IMPORTANTE: Esta contraseña debe guardarse hasheada (encriptada), nunca en texto plano
    // Usaremos bcrypt para hashear la contraseña antes de guardarla
    @Column()
    password: string;

    // @Column({ default: true }) - Columna con valor por defecto
    // isActive indica si la cuenta del usuario está activa o deshabilitada
    // Por defecto es true, lo que significa que las cuentas nuevas están activas
    @Column({ default: true })
    isActive: boolean;

    // @Column({ default: 'user' }) - Columna para el rol del usuario
    // Los roles comunes son: 'user' (usuario normal) y 'admin' (administrador)
    // Por defecto, todos los usuarios nuevos tendrán el rol 'user'
    @Column({ default: 'user' })
    role: string;

    // @CreateDateColumn() - Decorador especial de TypeORM
    // Genera automáticamente la fecha y hora cuando se crea el registro
    // No necesitas asignar este valor manualmente, TypeORM lo hace por ti
    @CreateDateColumn()
    createdAt: Date;

    // @UpdateDateColumn() - Decorador especial de TypeORM
    // Se actualiza automáticamente cada vez que se modifica el registro
    // Útil para saber cuándo fue la última vez que se actualizó la información del usuario
    @UpdateDateColumn()
    updatedAt: Date;
}
