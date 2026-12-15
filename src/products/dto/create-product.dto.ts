import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
    @ApiProperty({ description: 'name' })
    name: string;

    @ApiProperty({ description: 'description' })
    description: string;

    @ApiProperty({ description: 'price' })
    price: number;

    @ApiProperty({ description: 'categoryId' })
    categoryId: number;
}
