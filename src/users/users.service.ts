import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class UsersService {
  private users: User[] = [];

  create(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User {
    const newUser: User = {
      id: randomUUID(),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  // findByEmail - Método para buscar un usuario por su correo electrónico
  // @param email - El email del usuario a buscar (tipo string)
  // @returns User si encuentra el usuario, undefined si no existe
  // Este método es fundamental para la autenticación JWT:
  // 1. Cuando un usuario intenta hacer login, envía su email y contraseña
  // 2. Usamos findByEmail para buscar si existe un usuario con ese email
  // 3. Si existe, comparamos la contraseña hasheada para validar el login
  // 4. Si la validación es exitosa, generamos el JWT Token
  findByEmail(email: string): User | undefined {

    // Array.find() recorre el array y retorna el primer elemento
    // donde user.email coincida con el email proporcionado
    return this.users.find((user) => user.email === email);
  }

  // findByID - Metodo para buscar un usuario por su ID
  // @param id - El ID del usuario a buscar (recuerden que es UUID)
  // @returns User si encuentra el usuario, undefined si no existe

  findById(id: string): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  // findAll - Método para obtener todos los usuarios (sin contraseñas)
  // @returns User[] - Un array de usuarios

  findAll(): Omit<User, 'password'>[] {
    return this.users;
  }

  update(id: string, updateUserDto: UpdateUserDto): User | undefined {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      return undefined;
    }
    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updateUserDto,
      updatedAt: new Date(),
    };
    return this.users[userIndex];
  }

  remove(id: string): boolean {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      return false;
    }
    this.users.splice(userIndex, 1);
    return true;
  }
}
