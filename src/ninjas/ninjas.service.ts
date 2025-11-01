import { Injectable } from '@nestjs/common';
import { CreateNinjaDto } from './dto/create-ninja.dto';
import { UpdateNinjaDto } from './dto/update-ninja.dto';

@Injectable()
export class NinjasService {
  private ninjas = [
    { id: 1, name: 'Mubi', weapon: 'Master of Stealth' },
    { id: 2, name: 'Naruto Uzumaki', weapon: 'Kunai' },
    { id: 3, name: 'Sasuke Uchiha', weapon: 'Shuriken' },
    { id: 4, name: 'Sakura Haruno', weapon: 'Medical Ninjutsu' },
    { id: 5, name: 'Kakashi Hatake', weapon: 'Sharingan' },
    { id: 6, name: 'Hinata Hyuga', weapon: 'Byakugan' },
  ];

  getNinjas(
    weapon?:
      | 'Master of Stealth'
      | 'Kunai'
      | 'Shuriken'
      | 'Medical Ninjutsu'
      | 'Sharingan'
      | 'Byakugan'
      | 'Ninjato',
  ) {
    if (!weapon) {
      return this.ninjas;
    }
    return this.ninjas;
  }

  getNinjaById(id: number) {
    const ninja = this.ninjas.find((ninja) => ninja.id === id);
    if (!ninja) {
      throw new Error('Ninja not found');
    }
    return ninja;
  }

  createNinja(createNinjaDto: CreateNinjaDto) {
    const newNinja = {
      ...createNinjaDto,
      //   id: Date.now(),
      id: this.ninjas.length + 1,
    };
    if (!newNinja.name || !newNinja.weapon) {
      throw new Error('Name and Weapon are required');
    } else if (this.ninjas.some((ninja) => ninja.name === newNinja.name)) {
      throw new Error('Name must be unique');
    } else if (newNinja.weapon === 'Master of Stealth') {
      throw new Error("Can't create another ninja master");
    }
    this.ninjas.push(newNinja);
    return { ninja: newNinja, message: 'Ninja created successfully' };
  }

  updateNinja(id: number, updateNinjaDto: UpdateNinjaDto) {
    if (!this.ninjas.some((ninja) => ninja.id === id)) {
      throw new Error('Ninja not found');
    } else if (
      updateNinjaDto.name &&
      this.ninjas.some(
        (ninja) => ninja.name === updateNinjaDto.name && ninja.id !== id,
      )
    ) {
      throw new Error('Name must be unique');
    } else if (updateNinjaDto.name === 'Mubi') {
      throw new Error('Cannot change the name of the ninja master');
    } else if (updateNinjaDto.weapon === 'Master of Stealth') {
      throw new Error("Can't create another ninja master");
    }
    this.ninjas = this.ninjas.map((ninja) => {
      if (ninja.id === id) {
        return { ...ninja, ...updateNinjaDto };
      }
      return ninja;
    });
    return {
      ninja: this.getNinjaById(id),
      message: 'Ninja updated successfully',
    };
  }

  deleteNinja(id: number) {
    const toBeRemoved = this.getNinjaById(id);
    if (toBeRemoved.name === 'Mubi') {
      throw new Error('Cannot delete the ninja master');
    }
    this.ninjas = this.ninjas.filter((ninja) => ninja.id !== id);
    return { ninja: toBeRemoved, message: 'Ninja deleted successfully' };
  }
}
