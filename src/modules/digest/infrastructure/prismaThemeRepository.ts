import type { PrismaClient } from '../../../generated/prisma/client.ts';
import type { ThemeRepository } from '../application/themeRepository.ts';
import type { Theme } from '../domain/theme.ts';

export class PrismaThemeRepository implements ThemeRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findAll(): Promise<Theme[]> {
    return this.prisma.theme.findMany({
      select: { id: true, label: true, defaultPosition: true },
    });
  }
}
