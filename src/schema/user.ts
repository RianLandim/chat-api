import { pgTable } from "drizzle-orm/pg-core";

export const user = pgTable("users", (t) => ({
  id: t.serial("id").primaryKey(),
  name: t.text("name").notNull(),
  email: t.text("email").notNull().unique(),
  password: t.text("password").notNull(),

  createdAt: t.timestamp("created_at").notNull().defaultNow(),
  updatedAt: t.timestamp("updated_at").notNull().defaultNow(),

  deletedAt: t.timestamp("deleted_at"),
}));
