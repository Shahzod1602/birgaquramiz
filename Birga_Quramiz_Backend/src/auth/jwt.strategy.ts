import { Injectable } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: 'supersecret',
    })
  }

  async validate(payload: any) {
  const user = await this.prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      name: true,
      phone: true,
      role: true,
      createdAt: true,
    },
    })

    return user
  }
}