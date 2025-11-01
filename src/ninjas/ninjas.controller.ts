import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { CreateNinjaDto } from './dto/create-ninja.dto';
import { UpdateNinjaDto } from './dto/update-ninja.dto';
import { NinjasService } from './ninjas.service';
import { BeltGuard } from 'src/belt/belt.guard';

@Controller('ninjas')
export class NinjasController {
  constructor(private readonly ninjasService: NinjasService) {}

  // Get /ninjas --> "List of ninjas"
  //   @Get()
  //   getNinjas() {
  //     return this.ninjasService.getNinjas();
  //   }

  // Get /ninjas/:id --> "Details of ninja with id :id"
  @Get(':id')
  getNinjaById(@Param('id') id: string) {
    try {
      return this.ninjasService.getNinjaById(+id);
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new NotFoundException(error.message);
    }
  }

  // Get /ninjas?weapon=:weapon --> "Details of ninja with weapon :weapon"
  @Get()
  getNinjas(
    @Query('weapon') weapon: 'Kunai' | 'Shuriken' | 'Medical Ninjutsu',
  ) {
    // const service = new NinjasService();
    return this.ninjasService.getNinjas(weapon);
  }

  // Post /ninjas --> "Create a new ninja"
  @Post()
  @UseGuards(BeltGuard) // Applying BeltGuard to this route
  createNinja(@Body(new ValidationPipe()) createNinjaDto: CreateNinjaDto) {
    try {
      return this.ninjasService.createNinja(createNinjaDto);
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new BadRequestException(error.message);
    }
  }

  // Put /ninjas/:id --> "Update ninja with id :id"
  @Put(':id')
  @UseGuards(BeltGuard) // Applying BeltGuard to this route
  updateNinja(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ValidationPipe()) updateNinjaDto: UpdateNinjaDto,
  ) {
    // return this.ninjasService.updateNinja(+id, updateNinjaDto);
    try {
      return this.ninjasService.updateNinja(id, updateNinjaDto);
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new BadRequestException(error.message);
    }
  }

  // Delete /ninjas/:id --> "Delete ninja with id :id"
  @Delete(':id')
  @UseGuards(BeltGuard) // Applying BeltGuard to this route
  deleteNinja(@Param('id') id: string) {
    try {
      return this.ninjasService.deleteNinja(+id);
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new BadRequestException(error.message);
    }
  }
}
