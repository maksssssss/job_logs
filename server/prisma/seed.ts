import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const workTypes = [
  { name: 'Кирпичная кладка', unit: 'м³' },
  { name: 'Кладка перегородок', unit: 'м²' },
  { name: 'Монтаж опалубки', unit: 'м²' },
  { name: 'Бетонирование', unit: 'м³' },
  { name: 'Монтаж арматуры', unit: 'т' },
  { name: 'Штукатурка стен', unit: 'м²' },
  { name: 'Стяжка пола', unit: 'м²' },
  { name: 'Земляные работы', unit: 'м³' },
  { name: 'Установка окон', unit: 'шт' },
  { name: 'Монтаж дверей', unit: 'шт' },
]

async function main() {
  const result = await prisma.workType.createMany({
    data: workTypes,
    skipDuplicates: true,
  })
  console.log(`Seeded work_types: inserted ${result.count} new rows.`)
}

main()
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
  .finally(() => {
    void prisma.$disconnect()
  })
