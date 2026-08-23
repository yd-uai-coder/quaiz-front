import { sql } from "drizzle-orm";
import { integer, sqliteTable, sqliteView, text, unique } from "drizzle-orm/sqlite-core";

function commonColumns() {
  return {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
    updatedAt: integer("updated_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  };
}

export const users = sqliteTable("users", commonColumns());
export const categories = sqliteTable("categories", commonColumns());
export const keywords = sqliteTable("keywords", commonColumns());

export type Keyword = typeof keywords.$inferSelect;

// ─────────────────────────────────────────────
// shop_* テーブル群
// ─────────────────────────────────────────────
function shopMasterColumns() {
  return {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  };
}

export const shopCategories = sqliteTable("shop_categories", shopMasterColumns());
export const shopColors = sqliteTable("shop_colors", shopMasterColumns());
export const shopSizes = sqliteTable("shop_sizes", shopMasterColumns());

export const shopProducts = sqliteTable("shop_products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // 2000〜10000(100円単位)
  categoryId: integer("category_id")
    .notNull()
    .references(() => shopCategories.id),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(unixepoch())`),
});

export const shopProductVariants = sqliteView("shop_product_variants", {
  商品名: text("商品名").notNull(),
  説明: text("説明").notNull(),
  値段: integer("値段").notNull(),
  カテゴリ: text("カテゴリ").notNull(),
  色: text("色").notNull(),
  サイズ: text("サイズ").notNull(),
}).as(sql`
  select
    ${shopProducts.name} as "商品名",
    ${shopProducts.description} as "説明",
    ${shopProducts.price} as "値段",
    ${shopCategories.name} as "カテゴリ",
    ${shopColors.name} as "色",
    ${shopSizes.name} as "サイズ"
  from ${shopProducts}
  inner join ${shopCategories} on ${shopProducts.categoryId} = ${shopCategories.id}
  cross join ${shopColors}
  cross join ${shopSizes}
`);

export type ShopCategory = typeof shopCategories.$inferSelect;
export type ShopColor = typeof shopColors.$inferSelect;
export type ShopSize = typeof shopSizes.$inferSelect;
export type ShopProduct = typeof shopProducts.$inferSelect;
export type ShopProductVariant = typeof shopProductVariants.$inferSelect;

// ─────────────────────────────────────────────
// shop_orders / shop_monthly_targets
// ─────────────────────────────────────────────
export const shopOrders = sqliteTable("shop_orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  productId: integer("product_id")
    .notNull()
    .references(() => shopProducts.id),
  orderDate: text("order_date").notNull(),
  createdAt: text("created_at").notNull(),

  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(unixepoch())`),
});

export const shopMonthlyTargets = sqliteTable(
  "shop_monthly_targets",
  {
    year: integer("year").notNull(),
    month: integer("month").notNull(),
    target: integer("target").notNull(),
    createdAt: text("created_at").notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(unixepoch())`),
  },
 (table) => [unique().on(table.year, table.month)],
);

export const shopMonthlyOrderSummary = sqliteView("shop_monthly_order_summary", {
  年月: text("年月").notNull(),
  受注件数: integer("受注件数").notNull(),
  売上額: integer("売上額").notNull(),
  トップス: integer("トップス").notNull(),
  ボトムス: integer("ボトムス").notNull(),
  シューズ: integer("シューズ").notNull(),
  バッグ: integer("バッグ").notNull(),
}).as(sql`
  select
    strftime('%Y-%m', ${shopOrders.orderDate}) as "年月",
    count(*) as "受注件数",
    sum(${shopProducts.price}) as "売上額",
    sum(case when ${shopCategories.name} = 'tops' then 1 else 0 end) as "トップス",
    sum(case when ${shopCategories.name} = 'bottoms' then 1 else 0 end) as "ボトムス",
    sum(case when ${shopCategories.name} = 'shoes' then 1 else 0 end) as "シューズ",
    sum(case when ${shopCategories.name} = 'bag' then 1 else 0 end) as "バッグ"
  from ${shopOrders}
  inner join ${shopProducts} on ${shopOrders.productId} = ${shopProducts.id}
  inner join ${shopCategories} on ${shopProducts.categoryId} = ${shopCategories.id}
  group by strftime('%Y-%m', ${shopOrders.orderDate})
  order by strftime('%Y-%m', ${shopOrders.orderDate})
`);

export type ShopOrder = typeof shopOrders.$inferSelect;
export type ShopMonthlyTarget = typeof shopMonthlyTargets.$inferSelect;
export type ShopMonthlyOrderSummary = typeof shopMonthlyOrderSummary.$inferSelect;
