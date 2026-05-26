import { IsString, MinLength } from "class-validator";

export class CreateCarDto {

    @IsString({message: `The brand most be a cool string`})
    readonly brand!: string;

    @IsString()
    readonly model!: string;
}

// export class CreateCarDto {
//     readonly brand: string;
//     readonly model: string;

//     constructor(brand: string, model: string) {
//         this.brand = brand;
//         this.model = model;
//     }
// }