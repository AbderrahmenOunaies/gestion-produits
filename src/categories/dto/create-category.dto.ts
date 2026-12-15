import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
    @ApiProperty({ description: 'name' })
    name: string;

    @ApiProperty({ description: 'description' })
    description: string;
}
