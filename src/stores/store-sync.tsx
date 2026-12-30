"use client";

import { useEffect } from "react";

import { useShop } from "./shop";

/** Loads the saved demo data, and reloads it when another tab (such as the admin) changes it. */
export function StoreSync() {
  useEffect(() => {
    const load = async () => {
      await useShop.persist.rehydrate();
      useShop.setState({ ready: true });
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === useShop.persist.getOptions().name) void load();
    };
    void load();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}
