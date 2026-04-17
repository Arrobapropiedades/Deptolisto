import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Leads table para capturar información de clientes
export const leads = mysqlTable("leads", {
  id: int("id").autoincrement().primaryKey(),
  clientType: varchar("clientType", { length: 50 }).notNull(), // owner, broker, tenant, admin
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  address: text("address").notNull(),
  preferredDate: timestamp("preferredDate"),
  preferredTime: varchar("preferredTime", { length: 10 }),
  notes: text("notes"),
  status: mysqlEnum("status", ["new", "contacted", "scheduled", "completed", "rejected"]).default("new").notNull(),
  source: varchar("source", { length: 50 }).default("landing_page").notNull(), // landing_page, referral, etc
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Lead = typeof leads.$inferSelect;
export type InsertLead = typeof leads.$inferInsert;

// Quotes table para guardar cotizaciones
export const quotes = mysqlTable("quotes", {
  id: int("id").autoincrement().primaryKey(),
  leadId: int("leadId").notNull(),
  departmentType: varchar("departmentType", { length: 50 }).notNull(), // studio, 1bed, 2bed, 3bed, 4bed
  serviceType: varchar("serviceType", { length: 50 }).notNull(), // standard, deep, premium
  includePhotos: int("includePhotos").default(0).notNull(), // 0 or 1
  includeStaging: int("includeStaging").default(0).notNull(), // 0 or 1
  basePrice: int("basePrice").notNull(),
  totalPrice: int("totalPrice").notNull(),
  currency: varchar("currency", { length: 3 }).default("CLP").notNull(),
  expiresAt: timestamp("expiresAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Quote = typeof quotes.$inferSelect;
export type InsertQuote = typeof quotes.$inferInsert;