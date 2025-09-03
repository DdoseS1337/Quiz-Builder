import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
  IsInt,
  Min,
} from 'class-validator';

export class CreateOptionDto {
  @ApiProperty() @IsString() label!: string;
  @ApiProperty() @IsString() value!: string;
}

export class CreateQuestionDto {
  @ApiProperty({ enum: ['BOOLEAN', 'INPUT', 'CHECKBOX'] })
  @IsEnum(['BOOLEAN', 'INPUT', 'CHECKBOX'] as const)
  type!: 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

  @ApiProperty() @IsString() prompt!: string;

  @ApiProperty({ type: [CreateOptionDto], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOptionDto)
  options?: CreateOptionDto[];

  @ApiProperty({ type: [String] })
  @IsArray()
  correct!: string[];

  @ApiProperty({ required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number;
}

export class CreateQuizDto {
  @ApiProperty() @IsString() @IsNotEmpty() title!: string;

  @ApiProperty({ enum: ['DRAFT', 'PUBLISHED'], required: false })
  @IsOptional()
  @IsEnum(['DRAFT', 'PUBLISHED'] as const)
  status?: 'DRAFT' | 'PUBLISHED';

  @ApiProperty({ type: [CreateQuestionDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateQuestionDto)
  questions!: CreateQuestionDto[];
}
