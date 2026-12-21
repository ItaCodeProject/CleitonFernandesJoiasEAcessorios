import { sql } from "drizzle-orm";
import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  numeric,
  boolean,
  timestamp,
  index,
  uniqueIndex,
  relations,
} from "drizzle-orm/pg-core";

/*--------------------------Order status--------------------------*/
export const orderStatus = pgEnum(
  "order_status",
  [
    "pendente",
    "pago",
    "entregue",
    "cancelado",
  ]
);

/*--------------------------Products--------------------------*/
export const products = pgTable(
  "products",
  {
    id: uuid("id")
      .primaryKey()
      .defaultRandom(),
    code: text("code").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    category: text("category").notNull(),
    price: integer("price").notNull(),
    stock: integer("stock")
      .notNull()
      .default(1),
    status: boolean("status")
      .notNull()
      .default(true),
    images: text("images")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    material: text("material"),
    weight: numeric("weight", {
      precision: 6,
      scale: 2,
    }),
    hoop: text("hoop"),
    warranty: text("warranty"),
    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    uniqueIndex("products_code_idx").on(
      table.code
    ),
    index("products_category_idx").on(
      table.category
    ),
    index("products_status_idx").on(
      table.status
    ),
  ]
);

/*--------------------------Orders--------------------------*/
export const orders = pgTable(
  "orders",
  {
    id: uuid("id")
      .primaryKey()
      .defaultRandom(),
    status: orderStatus("status")
      .notNull()
      .default("pending"),
    total: integer("total").notNull(),
    customerName: text(
      "customer_name"
    ).notNull(),
    customerPhone: text("customer_phone"),
    shippingAddress: text(
      "shipping_address"
    ),
    notes: text("notes"),
    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("orders_status_idx").on(
      table.status
    ),
  ]
);

/*--------------------------Itens order--------------------------*/
export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id")
      .primaryKey()
      .defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, {
        onDelete: "cascade",
      }),
    productId: uuid("product_id").references(
      () => products.id,
      { onDelete: "set null" }
    ),
    productName: text(
      "product_name"
    ).notNull(),
    unitPrice: integer(
      "unit_price"
    ).notNull(),
    quantity: integer("quantity")
      .notNull()
      .default(1),
  },
  (table) => [
    index("order_items_order_idx").on(
      table.orderId
    ),
  ]
);

/*--------------------------Relations--------------------------*/
export const productsRelations = relations(
  products,
  ({ many }) => ({
    orderItems: many(orderItems),
  })
);

export const ordersRelations = relations(
  orders,
  ({ many }) => ({ items: many(orderItems) })
);

export const orderItemsRelations = relations(
  orderItems,
  ({ one }) => ({
    order: one(orders, {
      fields: [orderItems.orderId],
      references: [orders.id],
    }),
    product: one(products, {
      fields: [orderItems.productId],
      references: [products.id],
    }),
  })
);
