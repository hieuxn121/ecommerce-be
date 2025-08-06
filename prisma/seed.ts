import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Seed sản phẩm mẫu

    const products = [
        {
            name: 'iPhone 15 Pro Max',
            description: 'Flagship smartphone by Apple with A17 chip',
            price: 1299,
            imageUrl: 'https://my-ecommerce-bucket-121.s3.ap-southeast-2.amazonaws.com/products/iphone15_promax.jpg',
            stock: 100,
          },
          {
            name: 'Samsung Galaxy S24 Ultra',
            description: 'Top-tier Android phone with 200MP camera',
            price: 1199,
            imageUrl: 'https://my-ecommerce-bucket-121.s3.ap-southeast-2.amazonaws.com/products/galaxy-s24-ultra-titan.png',
            stock: 100,
          },
          {
            name: 'MacBook Air M3',
            description: 'Powerful and lightweight laptop with Apple M3 chip',
            price: 1499,
            imageUrl: 'https://my-ecommerce-bucket-121.s3.ap-southeast-2.amazonaws.com/products/macbook_air_m3.jpeg',
            stock: 100,
        },
    ];

    for (const product of products) {
        await prisma.product.create({
            data: product,
        })
    }

    console.log('Seed completed');
} 

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });