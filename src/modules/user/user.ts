import { eq } from "drizzle-orm";
import db from "../../database";
import { user as userSchema } from "../../schema";
import { genSaltSync, hashSync } from "bcrypt";
import z from "zod";

const salt = genSaltSync(10);

export async function add(name: string, email: string, password: string) {
  const parseData = z
    .object({
      name: z.string().min(1),
      email: z.email(),
      password: z.string().min(8).max(24),
    })
    .safeParse({
      name,
      email,
      password,
    });

  if (!parseData.success) {
    throw new Error("[BADREQUEST] Corpo da requisição errado!");
  }

  const emailAlreadyRegistered = await db
    .select({ email: userSchema.email })
    .from(userSchema)
    .where(eq(userSchema.email, parseData.data.email));

  if (emailAlreadyRegistered.length > 0) {
    throw new Error("Usuário já registrado");
  }

  const hashedPassword = hashSync(password, salt);

  const user = await db
    .insert(userSchema)
    .values({ name, email, password: hashedPassword })
    .returning();

  return user;
}

export async function list() {
  const users = await db.select().from(userSchema);

  return users;
}
