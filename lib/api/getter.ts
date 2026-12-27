'use server';

import prisma from '@/lib/infrastructure/prisma';

export async function getProducts() {
  return await prisma.product.findMany();
}
