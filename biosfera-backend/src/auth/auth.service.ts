import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { UnauthorizedException } from '@nestjs/common';

import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) {}

    async register(phone: string, password: string) {
        const hash = await bcrypt.hash(password, 10);
        return this.usersService.create(phone, hash);
    }

    async login(phone: string, password: string) {
        const user = await this.usersService.findByPhone(phone);
        if (!user) {
            throw new UnauthorizedException();
        }

        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
            throw new UnauthorizedException();
        }

        const token = this.jwtService.sign({ phone: user.phone, sub: user._id });
        return { access_token: token };
    }
}
