import { ApiProperty } from "@nestjs/swagger"

export class CreateUserDto {
    @ApiProperty({ description: 'name' })
    name: string;

    @ApiProperty({ description: 'email' })
    email: string;

    @ApiProperty({ description: 'password' })
    password: string;
}
