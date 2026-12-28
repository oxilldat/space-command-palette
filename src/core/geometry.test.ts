import assert from "node:assert/strict";
import test from "node:test";
import { annularSectorPolygon, fitRadialMenu, radialSlotCount, sectorPolygon, SUBMENU_EXPANSION } from "./geometry";

test("reserves the outer ring at either viewport corner before opening the folder", () => {
  for (const point of [{ x: 0, y: 0 }, { x: 800, y: 600 }]) {
    const { center, radius, scale } = fitRadialMenu(point, 140, true, 800, 600);
    const extent = radius + SUBMENU_EXPANSION * scale;
    assert.equal(radius, 140);
    assert.ok(center.x - extent >= 0 && center.x + extent <= 800);
    assert.ok(center.y - extent >= 0 && center.y + extent <= 600);
  }
});

test("fits the outer ring in a narrow window by scaling both rings", () => {
  const { center, radius, scale } = fitRadialMenu({ x: 0, y: 0 }, 140, true, 250, 190);
  const extent = radius + SUBMENU_EXPANSION * scale;
  assert.ok(scale < 1);
  assert.ok(center.x - extent >= 0 && center.x + extent <= 250);
  assert.ok(center.y - extent >= 0 && center.y + extent <= 190);
});

test("sector polygon creates a clipped donut wedge", () => {
  const polygon = sectorPolygon(0, 4, 120, 38);
  assert.match(polygon, /^polygon\(/);
  assert.ok(polygon.split(",").length >= 8);
  assert.equal(polygon.includes("NaN"), false);
});

test("a sparse menu always keeps four radial slots", () => {
  assert.equal(radialSlotCount(1), 4);
  assert.equal(radialSlotCount(3), 4);
  assert.equal(radialSlotCount(6), 6);
});

test("submenu fan accepts an arbitrary angular range", () => {
  const polygon = annularSectorPolygon(-0.8, -0.2, 170, 120);
  assert.match(polygon, /^polygon\(/);
  assert.equal(polygon.includes("NaN"), false);
});

