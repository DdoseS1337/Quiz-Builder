import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.quiz.create({
    data: {
      title: 'JS Basics',
      status: 'PUBLISHED',
      questions: {
        create: [
          {
            type: 'BOOLEAN',
            prompt: 'JS is single-threaded?',
            correct: ['true'],
            order: 0,
          },
          {
            type: 'INPUT',
            prompt: 'What is closure?',
            correct: ['free variables'],
            order: 1,
          },
          {
            type: 'CHECKBOX',
            prompt: 'Primitive types?',
            correct: ['string', 'number', 'boolean'],
            order: 2,
            options: {
              create: [
                { label: 'string', value: 'string' },
                { label: 'number', value: 'number' },
                { label: 'boolean', value: 'boolean' },
                { label: 'object', value: 'object' },
              ],
            },
          },
        ],
      },
    },
  });
}
main().finally(() => prisma.$disconnect());
