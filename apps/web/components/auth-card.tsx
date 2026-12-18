
import type { ComponentProps } from "react";
import { Card } from "./ui";
import { NonceStyle } from "./nonce-style";
import {
  currentHostBrand,
  currentIsMainHost,
} from "../lib/host-branding";

export async function AuthCard(
  props: ComponentProps<typeof Card>
) {
  const host = await currentHostBrand();
  const mainHost = await currentIsMainHost();

  const name =
    process.env.APP_BRAND_NAME?.trim() || "FlowPilot";

  const defaultBrand = {
    name,
    subline:
      process.env.APP_BRAND_SUBLINE?.trim() || "by Honeysoup",
    mark: name.charAt(0).toUpperCase(),
    logoUrl:
      process.env.APP_BRAND_LOGO_URL?.trim() ||
      "/flowpilot-logo.svg",
  };

  return (
    <>
      {host?.css ? <NonceStyle css={host.css} /> : null}
      <Card
        {...props}
        brand={
          host?.brand ??
          props.brand ??
          (mainHost ? defaultBrand : undefined)
        }
      />
    </>
  );
}
