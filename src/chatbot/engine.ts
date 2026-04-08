import { fuzzySearchProducts } from "../search";
import type { CartItem, Product } from "../types";
import type { LangCode } from "./languages";
import { languageNames, strings } from "./languages";

export type BotAction =
  | { type: "add"; productId: string }
  | { type: "remove"; productId: string }
  | { type: "none" };

export type BotReply = {
  text: string;
  action: BotAction;
  products?: Product[];
};

const norm = (s: string) => s.toLowerCase().trim();

const addKeywords: Record<LangCode, string[]> = {
  en: ["add", "order", "get", "want", "need", "put"],
  es: ["agregar", "añadir", "pedir", "quiero", "necesito", "poner"],
  fr: ["ajouter", "commander", "mettre", "veux", "besoin"],
  de: ["hinzufügen", "bestellen", "brauche", "möchte", "will"],
  zh: ["添加", "加", "要", "需要", "下单"],
};

const removeKeywords: Record<LangCode, string[]> = {
  en: ["remove", "delete", "drop", "cancel", "take out"],
  es: ["eliminar", "quitar", "borrar", "cancelar"],
  fr: ["retirer", "supprimer", "enlever", "annuler"],
  de: ["entfernen", "löschen", "stornieren", "raus"],
  zh: ["移除", "删除", "取消", "去掉"],
};

const stockKeywords: Record<LangCode, string[]> = {
  en: ["stock", "available", "check", "have", "inventory", "left"],
  es: ["stock", "disponible", "verificar", "inventario", "hay"],
  fr: ["stock", "disponible", "vérifier", "inventaire", "reste"],
  de: ["bestand", "verfügbar", "prüfen", "lager", "vorrat"],
  zh: ["库存", "有货", "查看", "还有"],
};

const searchKeywords: Record<LangCode, string[]> = {
  en: ["search", "find", "look", "browse", "show"],
  es: ["buscar", "encontrar", "mostrar", "ver"],
  fr: ["chercher", "trouver", "montrer", "voir"],
  de: ["suchen", "finden", "zeigen", "anschauen"],
  zh: ["搜索", "搜", "找", "查找", "查"],
};

const cartKeywords: Record<LangCode, string[]> = {
  en: ["cart", "basket", "my cart", "checkout", "total", "summary"],
  es: ["carrito", "mi carrito", "total", "resumen", "pagar"],
  fr: ["panier", "mon panier", "total", "résumé", "payer"],
  de: ["warenkorb", "mein warenkorb", "gesamt", "zusammenfassung", "kasse"],
  zh: ["购物车", "我的购物车", "总计", "结算"],
};

const helpKeywords: Record<LangCode, string[]> = {
  en: ["help", "what can you do", "commands", "menu", "?"],
  es: ["ayuda", "qué puedes hacer", "comandos", "menú", "?"],
  fr: ["aide", "que peux-tu faire", "commandes", "menu", "?"],
  de: ["hilfe", "was kannst du", "befehle", "menü", "?"],
  zh: ["帮助", "你能做什么", "命令", "菜单", "？"],
};

const deliveryKeywords: Record<LangCode, string[]> = {
  en: ["delivery", "cutoff", "when", "deadline", "time"],
  es: ["entrega", "corte", "cuándo", "hora", "plazo"],
  fr: ["livraison", "limite", "quand", "heure", "délai"],
  de: ["lieferung", "bestellschluss", "wann", "frist", "zeit"],
  zh: ["配送", "截止", "什么时候", "时间", "下单时间"],
};

const langKeywords: Record<LangCode, string[]> = {
  en: ["language", "lang", "switch language"],
  es: ["idioma", "cambiar idioma", "lengua"],
  fr: ["langue", "changer langue"],
  de: ["sprache", "sprache wechseln"],
  zh: ["语言", "切换语言", "换语言"],
};

const matchesAny = (input: string, keywords: string[]) =>
  keywords.some((k) => input.includes(k));

const extractTerm = (input: string, keywords: string[]) => {
  let remaining = input;
  for (const kw of keywords.sort((a, b) => b.length - a.length)) {
    remaining = remaining.replace(new RegExp(kw, "gi"), "");
  }
  return remaining.replace(/[^\w\s&# \u4e00-\u9fff]/g, "").trim();
};

const money = (v: number) => `$${v.toFixed(2)}`;

export function processMessage(
  input: string,
  lang: LangCode,
  inventory: Product[],
  cart: CartItem[],
  byId: Record<string, Product>,
  deliveryMinimum: number,
): { reply: BotReply; newLang?: LangCode } {
  const q = norm(input);
  const t = strings[lang];

  if (matchesAny(q, langKeywords[lang]) || /^(en|es|fr|de|zh)$/i.test(q.trim())) {
    const codes: LangCode[] = ["en", "es", "fr", "de", "zh"];
    const found = codes.find((c) => q.includes(c));
    if (found) {
      return {
        reply: { text: strings[found].langSwitched(languageNames[found]), action: { type: "none" } },
        newLang: found,
      };
    }
  }

  if (matchesAny(q, helpKeywords[lang])) {
    return { reply: { text: t.helpText, action: { type: "none" } } };
  }

  if (matchesAny(q, addKeywords[lang])) {
    const term = extractTerm(q, addKeywords[lang]);
    if (!term) {
      return { reply: { text: t.unknownIntent, action: { type: "none" } } };
    }
    const results = fuzzySearchProducts(term, inventory);
    if (results.length === 0) {
      return { reply: { text: t.searchNoResults(term), action: { type: "none" } } };
    }
    const product = results[0];
    if (product.inventoryStatus === "out_of_stock") {
      const sub = product.substituteId ? byId[product.substituteId] : undefined;
      if (sub) {
        return {
          reply: {
            text: t.substituteOffer(product.name, sub.name),
            action: { type: "none" },
            products: [sub],
          },
        };
      }
      return { reply: { text: t.outOfStock(product.name), action: { type: "none" } } };
    }
    const text =
      product.inventoryStatus === "low_stock"
        ? t.lowStock(product.name, product.inventoryCount)
        : t.addedToCart(product.name);
    return {
      reply: { text, action: { type: "add", productId: product.id }, products: [product] },
    };
  }

  if (matchesAny(q, removeKeywords[lang])) {
    const term = extractTerm(q, removeKeywords[lang]);
    if (!term) {
      return { reply: { text: t.unknownIntent, action: { type: "none" } } };
    }
    const results = fuzzySearchProducts(term, inventory);
    if (results.length === 0) {
      return { reply: { text: t.searchNoResults(term), action: { type: "none" } } };
    }
    const product = results[0];
    const inCart = cart.find((c) => c.productId === product.id);
    if (!inCart) {
      return {
        reply: { text: `**${product.name}** is not in your cart.`, action: { type: "none" } },
      };
    }
    return {
      reply: {
        text: t.removedFromCart(product.name),
        action: { type: "remove", productId: product.id },
      },
    };
  }

  if (matchesAny(q, stockKeywords[lang])) {
    const term = extractTerm(q, stockKeywords[lang]);
    if (!term) {
      return { reply: { text: t.unknownIntent, action: { type: "none" } } };
    }
    const results = fuzzySearchProducts(term, inventory);
    if (results.length === 0) {
      return { reply: { text: t.searchNoResults(term), action: { type: "none" } } };
    }
    const p = results[0];
    let text: string;
    if (p.inventoryStatus === "out_of_stock") {
      text = t.outOfStock(p.name);
      const sub = p.substituteId ? byId[p.substituteId] : undefined;
      if (sub) text += " " + t.substituteOffer(p.name, sub.name);
    } else if (p.inventoryStatus === "low_stock") {
      text = t.lowStock(p.name, p.inventoryCount);
    } else {
      text = t.inStock(p.name, p.inventoryCount);
    }
    return { reply: { text, action: { type: "none" }, products: [p] } };
  }

  if (matchesAny(q, searchKeywords[lang])) {
    const term = extractTerm(q, searchKeywords[lang]);
    if (!term) {
      return { reply: { text: t.unknownIntent, action: { type: "none" } } };
    }
    const results = fuzzySearchProducts(term, inventory);
    if (results.length === 0) {
      return { reply: { text: t.searchNoResults(term), action: { type: "none" } } };
    }
    const list = results
      .map(
        (r) =>
          `• **${r.name}** (${r.sku}) — ${money(r.price)}/${r.unit} — ${r.inventoryStatus === "out_of_stock" ? "86'D" : r.inventoryStatus === "low_stock" ? "Low Stock" : "In Stock"}`,
      )
      .join("\n");
    return {
      reply: {
        text: t.searchResults(results.length, term) + "\n" + list,
        action: { type: "none" },
        products: results,
      },
    };
  }

  if (matchesAny(q, cartKeywords[lang])) {
    if (cart.length === 0) {
      return { reply: { text: t.cartEmpty, action: { type: "none" } } };
    }
    const total = cart.reduce((s, l) => {
      const p = byId[l.productId];
      return p ? s + p.price * l.quantity : s;
    }, 0);
    const count = cart.reduce((s, l) => s + l.quantity, 0);
    let text = t.cartSummary(count, money(total), money(deliveryMinimum));
    if (total < deliveryMinimum) {
      text += "\n" + t.checkoutReminder(money(deliveryMinimum - total));
    }
    const lines = cart
      .map((l) => {
        const p = byId[l.productId];
        return p ? `• ${p.name} × ${l.quantity} = ${money(p.price * l.quantity)}` : null;
      })
      .filter(Boolean)
      .join("\n");
    return { reply: { text: text + "\n" + lines, action: { type: "none" } } };
  }

  if (matchesAny(q, deliveryKeywords[lang])) {
    const now = new Date();
    const cutoff = new Date(now);
    cutoff.setHours(18, 0, 0, 0);
    if (cutoff.getTime() <= now.getTime()) cutoff.setDate(cutoff.getDate() + 1);
    const diff = Math.floor((cutoff.getTime() - now.getTime()) / 1000);
    const h = Math.floor(diff / 3600);
    const m = Math.floor((diff % 3600) / 60);
    return { reply: { text: t.deliveryCutoff(h, m), action: { type: "none" } } };
  }

  return { reply: { text: t.unknownIntent, action: { type: "none" } } };
}
