import { create } from "zustand";
import { persist } from "zustand/middleware";

import { normalizeEmail, type Account } from "@/lib/account";
import type { Product } from "@/lib/catalog";
import {
  ORDER_STEPS,
  type Buyer,
  type Order,
  type OrderItem,
  type PaymentMethod,
} from "@/lib/orders";
import {
  availableUnits,
  findCartIssues,
  sameVariant,
  takeFromStock,
  type CartIssue,
  type CartItem,
} from "@/lib/stock";
import { DEMO_ACCOUNT } from "@/mocks/accounts";
import { ORDERS } from "@/mocks/orders";
import { PRODUCTS } from "@/mocks/products";

/**
 * Stand-in for the backend while the front is being approved: everything lives in this browser.
 * When the API exists, the server becomes the one that checks stock and creates orders.
 */
type Shop = {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  accounts: Account[];
  /** Id of the account that is signed in. */
  sessionId: string | null;
  cartOpen: boolean;
  /** False until the saved data is loaded, so screens do not flash the signed-out state. */
  ready: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: CartItem) => void;
  setQuantity: (item: CartItem, quantity: number) => void;
  removeFromCart: (item: CartItem) => void;
  placeOrder: (details: {
    buyer: Buyer;
    payment: PaymentMethod;
    shippingCents: number;
  }) => { ok: true; number: number } | { ok: false; issues: CartIssue[] };
  /** The demo never checks or stores a password. Returns false when the e-mail has no account. */
  signIn: (email: string) => boolean;
  /** Returns false when the e-mail is already taken. */
  signUp: (name: string, email: string) => boolean;
  signOut: () => void;
  /** Changes the signed-in account. Returns false when the new e-mail is already taken. */
  updateAccount: (change: Partial<Omit<Account, "id">>) => boolean;
  deleteAccount: () => void;
  addProduct: (product: Product) => void;
  setActive: (slug: string, active: boolean) => void;
  setStock: (slug: string, key: string, units: number) => void;
  advanceOrder: (number: number) => void;
  resetDemo: () => void;
};

const initial = {
  products: PRODUCTS,
  cart: [] as CartItem[],
  orders: ORDERS,
  accounts: [DEMO_ACCOUNT],
  sessionId: null as string | null,
};

/** The signed-in account, if any. */
export const currentAccount = ({ accounts, sessionId }: Pick<Shop, "accounts" | "sessionId">) =>
  accounts.find((account) => account.id === sessionId);

export const useShop = create<Shop>()(
  persist(
    (set, get) => {
      const updateProduct = (slug: string, change: (product: Product) => Partial<Product>) =>
        set(({ products }) => ({
          products: products.map((product) =>
            product.slug === slug ? { ...product, ...change(product) } : product,
          ),
        }));

      return {
        ...initial,
        cartOpen: false,
        ready: false,

        setCartOpen: (cartOpen) => set({ cartOpen }),

        addToCart: (item) =>
          set(({ cart, products }) => {
            const existing = cart.find((line) => sameVariant(line, item));
            const quantity = Math.min(
              (existing?.quantity ?? 0) + item.quantity,
              availableUnits(products, item),
            );
            if (quantity < 1) return {};
            return {
              cartOpen: true,
              cart: existing
                ? cart.map((line) => (line === existing ? { ...line, quantity } : line))
                : [...cart, { ...item, quantity }],
            };
          }),

        setQuantity: (item, quantity) =>
          set(({ cart }) => ({
            cart: cart.map((line) => (sameVariant(line, item) ? { ...line, quantity } : line)),
          })),

        removeFromCart: (item) =>
          set(({ cart }) => ({ cart: cart.filter((line) => !sameVariant(line, item)) })),

        placeOrder: ({ buyer, payment, shippingCents }) => {
          const { cart, products, orders, sessionId } = get();
          const issues = findCartIssues(cart, products);
          if (issues.length > 0) return { ok: false, issues };

          const number = Math.max(1000, ...orders.map((order) => order.number)) + 1;
          const items: OrderItem[] = cart.map((item) => {
            const product = products.find(({ slug }) => slug === item.slug)!;
            return { ...item, name: product.name, unitPriceCents: product.priceCents };
          });
          set({
            cart: [],
            products: takeFromStock(cart, products),
            orders: [
              {
                number,
                accountId: sessionId,
                status: "PAID",
                buyer,
                items,
                shippingCents,
                payment,
                history: { PAID: new Date().toISOString() },
              },
              ...orders,
            ],
          });
          return { ok: true, number };
        },

        signIn: (email) => {
          const account = get().accounts.find((each) => each.email === normalizeEmail(email));
          if (account) set({ sessionId: account.id });
          return account !== undefined;
        },

        signUp: (name, rawEmail) => {
          const email = normalizeEmail(rawEmail);
          const { accounts } = get();
          if (accounts.some((account) => account.email === email)) return false;
          const account: Account = {
            id: crypto.randomUUID(),
            name: name.trim(),
            email,
            phone: "",
            cpf: "",
            addresses: [],
            notifyOrders: true,
            notifyOffers: false,
          };
          set({ accounts: [...accounts, account], sessionId: account.id });
          return true;
        },

        signOut: () => set({ sessionId: null }),

        updateAccount: (change) => {
          const { accounts, sessionId } = get();
          const email = change.email && normalizeEmail(change.email);
          if (accounts.some((other) => other.id !== sessionId && other.email === email))
            return false;
          set({
            accounts: accounts.map((account) =>
              account.id === sessionId
                ? { ...account, ...change, email: email || account.email }
                : account,
            ),
          });
          return true;
        },

        deleteAccount: () =>
          set(({ accounts, sessionId }) => ({
            accounts: accounts.filter((account) => account.id !== sessionId),
            sessionId: null,
          })),

        addProduct: (product) => set(({ products }) => ({ products: [product, ...products] })),

        setActive: (slug, active) => updateProduct(slug, () => ({ active })),

        setStock: (slug, key, units) =>
          updateProduct(slug, ({ stock }) => ({ stock: { ...stock, [key]: units } })),

        advanceOrder: (number) =>
          set(({ orders }) => ({
            orders: orders.map((order) => {
              const next = ORDER_STEPS[ORDER_STEPS.indexOf(order.status) + 1];
              if (order.number !== number || !next) return order;
              return {
                ...order,
                status: next,
                trackingCode: next === "SHIPPED" ? `EXEMPLO${number}BR` : order.trackingCode,
                history: { ...order.history, [next]: new Date().toISOString() },
              };
            }),
          })),

        resetDemo: () => set(initial),
      };
    },
    {
      name: "jubri-demo",
      version: 4,
      // Older demo data has another shape: start over from the samples.
      migrate: () => initial,
      partialize: ({ products, cart, orders, accounts, sessionId }) => ({
        products,
        cart,
        orders,
        accounts,
        sessionId,
      }),
      // The server renders the initial data; StoreSync loads the saved data after hydration.
      skipHydration: true,
    },
  ),
);
