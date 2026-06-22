import { PrismaClient } from '../generated/prisma/index.js';

const prisma = new PrismaClient();

const samples = [
  {
    title: 'Продам ноутбук ASUS',
    description: 'Ноутбук ASUS VivoBook, 16GB RAM, SSD 512GB. Стан відмінний, використовувався для навчання.',
    price: 18500,
    category: 'sale',
    contactInfo: 'nelli@example.com',
  },
  {
    title: 'Ремонт комп\'ютерів',
    description: 'Професійний ремонт ноутбуків та ПК. Діагностика безкоштовно. Виїзд майстра по місту.',
    price: 500,
    category: 'service',
    contactInfo: '+380501234567',
  },
  {
    title: 'Шукаю frontend-розробника',
    description: 'IT-компанія шукає junior frontend-розробника. React, TypeScript. Офіс у центрі міста, гнучкий графік.',
    price: 35000,
    category: 'job',
    contactInfo: 'hr@company.com',
  },
  {
    title: 'Віддам книги з програмування',
    description: 'Безкоштовно віддам набір книг з JavaScript, Node.js та веб-розробки. Самовивіз.',
    price: 1,
    category: 'other',
    contactInfo: 'books@example.com',
  },
  {
    title: 'iPhone 13 Pro 256GB',
    description: 'Продам iPhone 13 Pro, колір Graphite, батарея 87%. Повна комплектація, без подряпин.',
    price: 22000,
    category: 'sale',
    contactInfo: '+380671112233',
  },
];

async function main() {
  const count = await prisma.announcement.count();
  if (count > 0) {
    console.log(`База вже містить ${count} оголошень, пропускаємо seed.`);
    return;
  }

  for (const item of samples) {
    await prisma.announcement.create({ data: item });
  }

  console.log(`Додано ${samples.length} тестових оголошень.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
