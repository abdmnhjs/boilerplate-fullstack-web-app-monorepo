import { PipeTransform, BadRequestException } from '@nestjs/common';
import { ZodType, ZodError } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(value: unknown) {
    try {
      return this.schema.parse(value);
    } catch (error) {
      if (error instanceof ZodError) {
        const formattedErrors = error.issues.map(
          (issue) => `${issue.path.join('.')}: ${issue.message}`,
        );
        throw new BadRequestException({
          message: 'Validation échouée',
          errors: formattedErrors,
        });
      }
      throw error;
    }
  }
}
