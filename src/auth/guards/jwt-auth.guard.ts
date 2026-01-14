import { Injectable, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    canActivate(context: ExecutionContext) {
        return super.canActivate(context);
    }

    handleRequest(err: any, user: any, info: any) {
        // Si existe un error o no hay usuario, se lanza una excepcion
        if (err || !user) {
            throw err || new UnauthorizedException("Token Invalido o Expirado.");
        }
        return user;
    }
}