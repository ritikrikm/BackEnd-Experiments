import bcrypt from "bcrypt"
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// // Add middleware after client creation
// prisma.$use(async (params, next) => {
//     // Pre: Before query
//     console.log('Before query:', params.model, params.action, params.args);

//     // If this is a User update or create, and password is being modified, hash it before saving
//     if (
//       params.model === 'User' &&
//       (params.action === 'create' || params.action === 'update' || params.action === 'updateMany') &&
//       params.args.data && params.args.data.password
//     ) {
//       params.args.data.password = await bcrypt.hash(params.args.data.password, 10);
//     }

//     const result = await next(params);
  
//     // Post: After query
//     console.log('After query:', params.model, params.action);
  
//     return result;
// });

const prismadb = async () => {
    try {
        await prisma.$connect();
        console.log("Prisma connected successfully.");
        return prisma;
    } catch (error) {
        console.log("Prisma connection error:", error);
        throw error;
    }
}

export default prismadb; 
 