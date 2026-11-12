// src/obras/obras.controller.ts
import { Controller, Get, Param } from '@nestjs/common';
import { ObrasService } from './obras.service';

@Controller('obras')
export class ObrasController {
  constructor(private readonly obrasService: ObrasService) {}

  @Get()
  findAll() {
    return this.obrasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.obrasService.findOne(+id);
  }
}