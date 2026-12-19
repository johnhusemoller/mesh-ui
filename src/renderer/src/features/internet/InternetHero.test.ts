import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";

import { SpeedGauge } from "./InternetHero";

vi.mock("~/app/router", () => ({}));

it.each([
  { value: 2000, plan: 2000, figure: "2.0", unit: "Gbps", description: "2.0 Gbps, 100% of plan" },
  { value: 2100, plan: 2000, figure: "2.1", unit: "Gbps", description: "2.1 Gbps, 5% over plan" },
  { value: 942, plan: null, figure: "942", unit: "Mbps", description: "942 Mbps of 2 Gbps" },
  { value: 0.32, plan: null, figure: "320", unit: "kbps", description: "320 kbps of 2 Gbps" },
])("shows and announces $figure $unit on the speed gauge", ({ value, plan, figure, unit, description }) => {
  const html = renderToStaticMarkup(
    createElement(SpeedGauge, { label: "Download", value, plan, fallbackMax: 2000, color: "currentColor", loading: false, size: 168 }),
  );
  expect(html).toContain(`>${figure}<`);
  expect(html).toContain(`>${unit}<`);
  expect(html).toContain(`aria-label="Download: ${description}"`);
});
