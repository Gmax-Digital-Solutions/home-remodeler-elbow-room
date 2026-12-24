"use client";

import { useState } from "react";
import { Panels } from "@/components/ui/panels";

const panels = (["dance1", "dance2", "dance3"] as const).map((id) => ({ id, image: id }));

export function Dance() {
  const [open, setOpen] = useState<string>("dance3");
  return <Panels panels={panels} open={open} setOpen={setOpen} />;
}
