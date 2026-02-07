// import express from "express";
// import 'dotenv/config';
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();
// console.log(process.env.DATABASE_URL);

// async function main() {
//   await prisma.$connect();
//   console.log("✅ Prisma connected successfully");
// }

// main();


// const app = express();


// app.get("/users", async (req, res) => {
//   const users = await prisma.user.findMany();
//   res.json(users);
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
import express from 'express';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';


dotenv.config();

const app = express();
app.use(express.json());

// Initialize Prisma with explicit configuration
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL
    }
  }
});

// OR simpler approach - just initialize normally since DATABASE_URL is in env
// const prisma = new PrismaClient();

// Test database connection
async function connectDB() {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
}

// Test route
app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/users', async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await prisma.user.create({
      data: { name, email }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
async function startServer() {
  await connectDB();
  
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

startServer().catch(console.error);

// Handle graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  console.log('👋 Disconnected from database');
  process.exit(0);
});