import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";
import {
  filterDesigns,
  readFilters,
  filterSearch,
  defaultFilters,
} from "../src/features/catalog.ts";
import type { Design } from "../src/domain/design.ts";

const designs: Design[] = JSON.parse(
  readFileSync(new URL("../src/data/designs.json", import.meta.url), "utf8"),
);
test("migration preserves every original design, price, URL, image, description and variant", () => {
  const oldCode = readFileSync(
    new URL("../legacy/script.js", import.meta.url),
    "utf8",
  ).split("const state =")[0];
  const context = vm.createContext({});
  const oldRows = JSON.parse(
    JSON.stringify(vm.runInContext(`${oldCode}; sites`, context)),
  );
  assert.ok(designs.length >= oldRows.length);
  assert.equal(new Set(designs.map((d) => d.slug)).size, designs.length);
  for (const original of oldRows) {
    const migrated = designs.find((d) => d.title === original.title)!;
    assert.ok(migrated, original.title);
    assert.equal(migrated.price, Number(original.price.replace(/\D/g, "")));
    assert.equal(migrated.demoUrl, original.url);
    assert.equal(migrated.description, original.description);
    assert.equal(migrated.coverImage, original.coverImage);
    assert.deepEqual(migrated.colorVariants, original.variants || []);
    assert.deepEqual(migrated.palette, original.palette);
    assert.deepEqual(migrated.tags, original.tags);
    assert.equal(migrated.category, original.category);
    assert.ok(existsSync(migrated.coverImage.split("?")[0]));
  }
});
test("category and search work together, sort uses numeric prices", () => {
  const birthdays = filterDesigns(designs, {
    ...defaultFilters,
    category: "birthdays",
    sort: "price-desc",
  });
  assert.equal(birthdays.length, 5);
  assert.ok(
    birthdays.every((d, i) => i === 0 || birthdays[i - 1].price >= d.price),
  );
  const lilies = filterDesigns(designs, {
    ...defaultFilters,
    query: "лилии",
    category: "weddings",
  });
  assert.equal(lilies.length, 1);
  assert.equal(lilies[0].slug, "lilies");
  assert.equal(
    filterDesigns(designs, { ...defaultFilters, query: "совсем-нет-такого" })
      .length,
    0,
  );
});
test("URL state roundtrips and invalid limits/sorts are bounded", () => {
  const state = {
    ...defaultFilters,
    category: "weddings",
    query: "Тихая классика",
    limit: 18,
    sort: "price-asc" as const,
  };
  assert.deepEqual(readFilters(filterSearch(state)), state);
  assert.deepEqual(readFilters("?sort=broken&limit=-20"), defaultFilters);
  assert.equal(readFilters("?limit=999999").limit, 999);
});

test("favorites combine with category, search and URL state", () => {
  const favorites = ["lilies", "birthday-pearl"];
  const filters = { ...defaultFilters, favoritesOnly: true };
  assert.equal(filterDesigns(designs, filters, favorites).length, 2);
  assert.equal(
    filterDesigns(designs, { ...filters, category: "birthdays" }, favorites)[0]
      .slug,
    "birthday-pearl",
  );
  assert.equal(
    filterDesigns(designs, { ...filters, query: "лилии" }, favorites)[0].slug,
    "lilies",
  );
  assert.equal(filterDesigns(designs, filters).length, 0);
  assert.deepEqual(readFilters(filterSearch(filters)), filters);
});
