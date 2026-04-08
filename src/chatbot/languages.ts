export type LangCode = "en" | "es" | "fr" | "de" | "zh";

export const languageNames: Record<LangCode, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  zh: "中文",
};

type Strings = {
  welcome: string;
  placeholder: string;
  addedToCart: (name: string) => string;
  outOfStock: (name: string) => string;
  lowStock: (name: string, count: number) => string;
  inStock: (name: string, count: number) => string;
  substituteOffer: (original: string, sub: string) => string;
  cartSummary: (count: number, total: string, minimum: string) => string;
  cartEmpty: string;
  searchNoResults: (query: string) => string;
  searchResults: (count: number, query: string) => string;
  removedFromCart: (name: string) => string;
  helpText: string;
  unknownIntent: string;
  langSwitched: (lang: string) => string;
  checkoutReminder: (remaining: string) => string;
  deliveryCutoff: (hours: number, minutes: number) => string;
};

export const strings: Record<LangCode, Strings> = {
  en: {
    welcome:
      "Hi Chef! I'm your ordering assistant. I can add items to your cart, check stock, search products, and more. How can I help?",
    placeholder: "Type a message… e.g. \"add mozzarella\"",
    addedToCart: (n) => `Done! Added **${n}** to your cart.`,
    outOfStock: (n) => `Sorry, **${n}** is currently 86'd (out of stock).`,
    lowStock: (n, c) => `**${n}** is in stock but running low — only **${c}** left. Added to cart.`,
    inStock: (n, c) => `**${n}** is in stock (**${c}** available).`,
    substituteOffer: (o, s) =>
      `**${o}** is unavailable. Would you like me to add **${s}** as a substitute instead?`,
    cartSummary: (c, t, m) =>
      `Your cart has **${c}** item(s) totaling **${t}**. Delivery minimum is **${m}**.`,
    cartEmpty: "Your cart is empty. Tell me what you need!",
    searchNoResults: (q) => `No results found for "${q}". Try a different term.`,
    searchResults: (c, q) => `Found **${c}** result(s) for "${q}":`,
    removedFromCart: (n) => `Removed **${n}** from your cart.`,
    helpText:
      'I can help you with:\n• **"add [item]"** — add an item to cart\n• **"remove [item]"** — remove from cart\n• **"check stock [item]"** — check availability\n• **"search [term]"** — find products\n• **"my cart"** — view cart summary\n• **"delivery time"** — check cutoff\n• **"language [en/es/fr/de/zh]"** — switch language',
    unknownIntent:
      "I didn't quite catch that. Try saying **\"add\"**, **\"search\"**, **\"my cart\"**, or **\"help\"**.",
    langSwitched: (l) => `Language switched to **${l}**.`,
    checkoutReminder: (r) =>
      `You still need **${r}** more to meet the delivery minimum. Keep adding items!`,
    deliveryCutoff: (h, m) =>
      `Order within **${h}h ${m}m** for next-day delivery (cutoff 6 PM EST).`,
  },

  es: {
    welcome:
      "¡Hola Chef! Soy tu asistente de pedidos. Puedo agregar artículos al carrito, verificar inventario, buscar productos y más. ¿Cómo puedo ayudarte?",
    placeholder: 'Escribe un mensaje… ej. "agregar mozzarella"',
    addedToCart: (n) => `¡Listo! **${n}** agregado al carrito.`,
    outOfStock: (n) => `Lo siento, **${n}** está agotado (86'd).`,
    lowStock: (n, c) => `**${n}** tiene stock bajo — solo quedan **${c}**. Agregado al carrito.`,
    inStock: (n, c) => `**${n}** está en stock (**${c}** disponibles).`,
    substituteOffer: (o, s) =>
      `**${o}** no está disponible. ¿Quieres que agregue **${s}** como sustituto?`,
    cartSummary: (c, t, m) =>
      `Tu carrito tiene **${c}** artículo(s) por un total de **${t}**. El mínimo de entrega es **${m}**.`,
    cartEmpty: "Tu carrito está vacío. ¡Dime qué necesitas!",
    searchNoResults: (q) => `No se encontraron resultados para "${q}".`,
    searchResults: (c, q) => `Se encontraron **${c}** resultado(s) para "${q}":`,
    removedFromCart: (n) => `**${n}** eliminado del carrito.`,
    helpText:
      'Puedo ayudarte con:\n• **"agregar [artículo]"** — agregar al carrito\n• **"eliminar [artículo]"** — quitar del carrito\n• **"stock [artículo]"** — verificar disponibilidad\n• **"buscar [término]"** — buscar productos\n• **"mi carrito"** — ver resumen\n• **"entrega"** — hora de corte\n• **"idioma [en/es/fr/de/zh]"** — cambiar idioma',
    unknownIntent:
      'No entendí bien. Prueba con **"agregar"**, **"buscar"**, **"mi carrito"** o **"ayuda"**.',
    langSwitched: (l) => `Idioma cambiado a **${l}**.`,
    checkoutReminder: (r) =>
      `Aún necesitas **${r}** más para alcanzar el mínimo de entrega.`,
    deliveryCutoff: (h, m) =>
      `Ordena en las próximas **${h}h ${m}m** para entrega mañana (corte 6 PM EST).`,
  },

  fr: {
    welcome:
      "Bonjour Chef ! Je suis votre assistant de commande. Je peux ajouter des articles, vérifier le stock, rechercher des produits et plus encore. Comment puis-je vous aider ?",
    placeholder: 'Tapez un message… ex. "ajouter mozzarella"',
    addedToCart: (n) => `C'est fait ! **${n}** ajouté au panier.`,
    outOfStock: (n) => `Désolé, **${n}** est en rupture de stock (86'd).`,
    lowStock: (n, c) => `**${n}** est en stock mais limité — seulement **${c}** restant(s). Ajouté au panier.`,
    inStock: (n, c) => `**${n}** est en stock (**${c}** disponible(s)).`,
    substituteOffer: (o, s) =>
      `**${o}** n'est pas disponible. Voulez-vous que j'ajoute **${s}** comme substitut ?`,
    cartSummary: (c, t, m) =>
      `Votre panier contient **${c}** article(s) pour un total de **${t}**. Le minimum de livraison est **${m}**.`,
    cartEmpty: "Votre panier est vide. Dites-moi ce qu'il vous faut !",
    searchNoResults: (q) => `Aucun résultat trouvé pour "${q}".`,
    searchResults: (c, q) => `**${c}** résultat(s) trouvé(s) pour "${q}" :`,
    removedFromCart: (n) => `**${n}** retiré du panier.`,
    helpText:
      'Je peux vous aider avec :\n• **"ajouter [article]"** — ajouter au panier\n• **"retirer [article]"** — retirer du panier\n• **"stock [article]"** — vérifier disponibilité\n• **"chercher [terme]"** — rechercher des produits\n• **"mon panier"** — voir le résumé\n• **"livraison"** — heure limite\n• **"langue [en/es/fr/de/zh]"** — changer de langue',
    unknownIntent:
      'Je n\'ai pas compris. Essayez **"ajouter"**, **"chercher"**, **"mon panier"** ou **"aide"**.',
    langSwitched: (l) => `Langue changée en **${l}**.`,
    checkoutReminder: (r) =>
      `Il vous manque encore **${r}** pour atteindre le minimum de livraison.`,
    deliveryCutoff: (h, m) =>
      `Commandez dans les **${h}h ${m}m** pour une livraison demain (limite 18h EST).`,
  },

  de: {
    welcome:
      "Hallo Chef! Ich bin Ihr Bestell-Assistent. Ich kann Artikel zum Warenkorb hinzufügen, den Bestand prüfen, Produkte suchen und mehr. Wie kann ich helfen?",
    placeholder: 'Nachricht eingeben… z.B. "Mozzarella hinzufügen"',
    addedToCart: (n) => `Erledigt! **${n}** wurde zum Warenkorb hinzugefügt.`,
    outOfStock: (n) => `Entschuldigung, **${n}** ist derzeit nicht verfügbar (86'd).`,
    lowStock: (n, c) => `**${n}** ist auf Lager, aber knapp — nur noch **${c}**. Zum Warenkorb hinzugefügt.`,
    inStock: (n, c) => `**${n}** ist auf Lager (**${c}** verfügbar).`,
    substituteOffer: (o, s) =>
      `**${o}** ist nicht verfügbar. Soll ich **${s}** als Ersatz hinzufügen?`,
    cartSummary: (c, t, m) =>
      `Ihr Warenkorb enthält **${c}** Artikel für insgesamt **${t}**. Das Lieferminimum beträgt **${m}**.`,
    cartEmpty: "Ihr Warenkorb ist leer. Sagen Sie mir, was Sie brauchen!",
    searchNoResults: (q) => `Keine Ergebnisse für "${q}" gefunden.`,
    searchResults: (c, q) => `**${c}** Ergebnis(se) für "${q}" gefunden:`,
    removedFromCart: (n) => `**${n}** aus dem Warenkorb entfernt.`,
    helpText:
      'Ich kann helfen mit:\n• **"hinzufügen [Artikel]"** — zum Warenkorb\n• **"entfernen [Artikel]"** — aus dem Warenkorb\n• **"bestand [Artikel]"** — Verfügbarkeit prüfen\n• **"suchen [Begriff]"** — Produkte suchen\n• **"warenkorb"** — Zusammenfassung\n• **"lieferung"** — Bestellschluss\n• **"sprache [en/es/fr/de/zh]"** — Sprache wechseln',
    unknownIntent:
      'Das habe ich nicht verstanden. Versuchen Sie **"hinzufügen"**, **"suchen"**, **"warenkorb"** oder **"hilfe"**.',
    langSwitched: (l) => `Sprache auf **${l}** geändert.`,
    checkoutReminder: (r) =>
      `Sie brauchen noch **${r}** um das Lieferminimum zu erreichen.`,
    deliveryCutoff: (h, m) =>
      `Bestellen Sie innerhalb von **${h}h ${m}m** für Lieferung morgen (Bestellschluss 18 Uhr EST).`,
  },

  zh: {
    welcome:
      "您好，大厨！我是您的订购助手。我可以将商品添加到购物车、查看库存、搜索产品等。有什么可以帮您的？",
    placeholder: "输入消息\u2026 例如\u300C添加 mozzarella\u300D",
    addedToCart: (n) => `完成！**${n}** 已添加到购物车。`,
    outOfStock: (n) => `抱歉，**${n}** 目前缺货（86'd）。`,
    lowStock: (n, c) => `**${n}** 有货但库存不足——仅剩 **${c}** 件。已添加到购物车。`,
    inStock: (n, c) => `**${n}** 有货（**${c}** 件可用）。`,
    substituteOffer: (o, s) =>
      `**${o}** 目前无货。是否添加 **${s}** 作为替代品？`,
    cartSummary: (c, t, m) =>
      `您的购物车有 **${c}** 件商品，总计 **${t}**。最低配送金额为 **${m}**。`,
    cartEmpty: "您的购物车是空的。告诉我您需要什么！",
    searchNoResults: (q) => `未找到「${q}」的结果。请尝试其他关键词。`,
    searchResults: (c, q) => `找到 **${c}** 个「${q}」的结果：`,
    removedFromCart: (n) => `已从购物车中移除 **${n}**。`,
    helpText:
      "我可以帮您：\n• **「添加 [商品]」** \u2014 添加到购物车\n• **「移除 [商品]」** \u2014 从购物车移除\n• **「库存 [商品]」** \u2014 查看库存\n• **「搜索 [关键词]」** \u2014 搜索产品\n• **「购物车」** \u2014 查看购物车\n• **「配送」** \u2014 截止时间\n• **「语言 [en/es/fr/de/zh]」** \u2014 切换语言",
    unknownIntent:
      "我没有理解您的意思。请尝试 **「添加」**、**「搜索」**、**「购物车」** 或 **「帮助」**。",
    langSwitched: (l) => `语言已切换为 **${l}**。`,
    checkoutReminder: (r) =>
      `您还需要 **${r}** 才能达到最低配送金额。继续添加商品吧！`,
    deliveryCutoff: (h, m) =>
      `在 **${h}小时 ${m}分钟** 内下单可享受次日配送（截止时间：美东时间下午6点）。`,
  },
};
