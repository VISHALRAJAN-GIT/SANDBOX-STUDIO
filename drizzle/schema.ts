import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  teamRole: varchar("teamRole", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const inquiries = mysqlTable("inquiries", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  business: varchar("business", { length: 200 }),
  projectType: varchar("projectType", { length: 80 }).notNull(),
  budget: varchar("budget", { length: 80 }),
  timeline: varchar("timeline", { length: 80 }),
  description: text("description").notNull(),
  source: varchar("source", { length: 40 }).default("contact").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type Inquiry = typeof inquiries.$inferSelect;

export const estimatorRequests = mysqlTable("estimator_requests", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  projectType: varchar("projectType", { length: 80 }).notNull(),
  pages: varchar("pages", { length: 80 }).notNull(),
  features: text("features"),
  integrations: text("integrations"),
  designLevel: varchar("designLevel", { length: 80 }).notNull(),
  timeline: varchar("timeline", { length: 80 }).notNull(),
  budget: varchar("budget", { length: 80 }),
  estimateLow: int("estimateLow").notNull(),
  estimateHigh: int("estimateHigh").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type EstimatorRequest = typeof estimatorRequests.$inferSelect;

export const auditRequests = mysqlTable("audit_requests", {
  id: int("id").autoincrement().primaryKey(),
  kind: mysqlEnum("kind", ["seo", "automation"]).notNull(),
  name: varchar("name", { length: 160 }),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  websiteUrl: varchar("websiteUrl", { length: 500 }),
  location: varchar("location", { length: 200 }),
  keywords: text("keywords"),
  tools: text("tools"),
  challenges: text("challenges"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type AuditRequest = typeof auditRequests.$inferSelect;

export const newsletterSubscribers = mysqlTable("newsletter_subscribers", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
