import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FAVORITES_STORAGE_KEY,
  parseFavoriteIds,
  readFavorites,
  saveFavorites,
} from "../src/services/favorites.ts";

test("favorites survive a fresh read and removing the final item persists", () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  };
  assert.equal(saveFavorites(storage, ["lilies", "pearl"]), true);
  assert.deepEqual(readFavorites(storage, ["lilies", "pearl"]).ids, [
    "lilies",
    "pearl",
  ]);
  assert.equal(saveFavorites(storage, []), true);
  assert.equal(values.get(FAVORITES_STORAGE_KEY), "[]");
  assert.deepEqual(readFavorites(storage, ["lilies", "pearl"]).ids, []);
});

test("invalid saved data is safe and unknown or duplicate IDs are removed", () => {
  assert.deepEqual(parseFavoriteIds("{broken", ["lilies"]), []);
  assert.deepEqual(parseFavoriteIds('{"lilies":true}', ["lilies"]), []);
  assert.deepEqual(
    parseFavoriteIds('["lilies",42,"deleted","lilies"]', ["lilies"]),
    ["lilies"],
  );
});

test("unavailable or full storage is reported without throwing", () => {
  const denied = {
    getItem: () => {
      throw new Error("denied");
    },
    setItem: () => {
      throw new Error("quota");
    },
  };
  assert.deepEqual(readFavorites(denied, ["lilies"]), {
    ids: [],
    available: false,
  });
  assert.equal(saveFavorites(denied, ["lilies"]), false);
  assert.equal(saveFavorites(null, ["lilies"]), false);
});
