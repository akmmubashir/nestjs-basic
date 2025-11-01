import { IsEnum, MinLength } from 'class-validator';

export class CreateNinjaDto {
  // Name of the ninja
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @MinLength(3)
  name: string;
  // Weapon of the ninja
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsEnum(
    [
      'Master of Stealth',
      'Kunai',
      'Shuriken',
      'Medical Ninjutsu',
      'Ninjato',
      'Stealth',
      'Sharingan',
      'Byakugan',
    ],
    {
      message:
        'Invalid weapon type, Available types are: Master of Stealth, Kunai, Shuriken, Medical Ninjutsu, Ninjato, Stealth, Sharingan, Byakugan',
    },
  )
  weapon:
    | 'Master of Stealth'
    | 'Kunai'
    | 'Shuriken'
    | 'Medical Ninjutsu'
    | 'Ninjato'
    | 'Stealth'
    | 'Sharingan'
    | 'Byakugan';
}
