import React from "react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import type { Dictionary } from "@/lib/i18n";
import type { ResponsibilityStatus } from "@/lib/schema";

interface StatusBadgeProps {
  status: ResponsibilityStatus;
  dict: Dictionary;
}

const statusMap: Record<
  ResponsibilityStatus,
  { variant: BadgeVariant; key: keyof Dictionary["status"] }
> = {
  "Court-proven": { variant: "court-proven", key: "courtProven" },
  Claimed: { variant: "claimed", key: "claimed" },
  Alleged: { variant: "alleged", key: "alleged" },
  Unsolved: { variant: "unsolved", key: "unsolved" },
};

export function StatusBadge({ status, dict }: StatusBadgeProps) {
  const entry = statusMap[status];
  return <Badge variant={entry.variant}>{dict.status[entry.key]}</Badge>;
}
