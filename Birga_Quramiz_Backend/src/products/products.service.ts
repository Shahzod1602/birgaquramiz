import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) { }

  async create(data: any, user: any) {
    const seller = await this.prisma.seller.findUnique({
      where: { userId: user.id },
    })

    if (!seller) {
      throw new BadRequestException('You are not a seller')
    }

    return this.prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        stock: data.stock,
        sellerId: seller.id,
      },
    })
  }

  async getApproved(page = 1, limit = 10) {
    const safePage = page < 1 ? 1 : page
    const safeLimit = limit > 100 ? 100 : limit

    const skip = (safePage - 1) * safeLimit

    const whereCondition = {
      status: 'APPROVED' as const,
    }

    const [products, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where: whereCondition,
        include: {
          seller: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
        skip,
        take: safeLimit,
      }),

      this.prisma.product.count({
        where: whereCondition,
      }),
    ])

    return {
      data: products,
      meta: {
        total,
        page: safePage,
        limit: safeLimit,
        totalPages: Math.ceil(total / safeLimit),
      },
    }
  }

  // 🔥 ADMIN — получить все PENDING товары
  async getPending() {
    return this.prisma.product.findMany({
      where: { status: 'PENDING' },
      include: { seller: true },
    })
  }

  // 🔥 ADMIN — одобрить товар
  async approve(productId: string) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
    })

    if (!product) {
      throw new NotFoundException('Product not found')
    }

    return this.prisma.product.update({
      where: { id: productId },
      data: { status: 'APPROVED' },
    })
  }
}