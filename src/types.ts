export type InventoryStatus = "in_stock" | "low_stock" | "out_of_stock";

export type Product = {
  id: string;
  sku: string;
  name: string;
  brand: string;
  unit: string;
  price: number;
  inventoryStatus: InventoryStatus;
  inventoryCount: number;
  substituteId?: string;
  orderFrequency: number;
  image: string;
  category: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type RequisitionItem = {
  id: string;
  name: string;
  checked: boolean;
};

export type FeatureFlags = {
  commandCenterHomepage: boolean;
  dynamicInventoryAlerts: boolean;
  chefCentricSearch: boolean;
  cartRequisitionSync: boolean;
};

export type AnalyticsEventName =
  | "delivery_timer_viewed"
  | "quick_reorder_add"
  | "inventory_badge_seen"
  | "substitute_accepted"
  | "search_query_submitted"
  | "search_typeahead_latency_ms"
  | "cart_minimum_progress_viewed"
  | "requisition_bulk_delete";
