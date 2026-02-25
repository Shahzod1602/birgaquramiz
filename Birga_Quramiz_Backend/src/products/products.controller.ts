import {
  Controller,
  Post,
  Body,
  Get,
  Req,
  UseGuards,
  Param,
  Query
} from '@nestjs/common'
import { ProductsService } from './products.service'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { RolesGuard } from '../auth/roles.guard'
import { Roles } from '../auth/roles.decorator'
import { CreateProductDto } from './dto/create-product.dto'

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) { }

  // 🔥 SELLER создаёт товар
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SELLER')
  create(
    @Body() body: CreateProductDto,
    @Req() req: any,
  ) {
    return this.productsService.create(body, req.user)
  }

  // 🔥 Клиенты видят только APPROVED
  @Get()
  getApproved(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    return this.productsService.getApproved(
      Number(page),
      Number(limit),
    )
  }

  // 🔥 ADMIN получает все PENDING товары
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Get('admin/pending')
  getPending() {
    return this.productsService.getPending()
  }

  // 🔥 ADMIN одобряет товар
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post('admin/approve/:id')
  approve(@Param('id') id: string) {
    return this.productsService.approve(id)
  }
}