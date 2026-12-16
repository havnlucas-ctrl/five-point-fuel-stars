import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

/** Informational bag only: checkout happens on the external VE marketplace, so there is no cart state. */
export function BagDrawer() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { setOpen(false); }, [path]);
  return <Sheet open={open} onOpenChange={setOpen}>
    <SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Open shopping bag"><ShoppingBag /></Button></SheetTrigger>
    <SheetContent side="right" className="bag-drawer flex w-[min(100vw,24rem)] flex-col gap-6 sm:max-w-sm">
      <SheetHeader className="text-left">
        <SheetTitle className="font-display text-3xl">Your bag</SheetTitle>
        <SheetDescription className="text-base leading-relaxed text-foreground">Buy buttons take you to the VE marketplace for checkout.</SheetDescription>
      </SheetHeader>
      <div className="flex flex-col gap-3">
        <Button asChild size="lg" className="h-12 justify-between"><Link to="/blends" onClick={() => setOpen(false)}>Shop blends on the VE marketplace<ArrowUpRight /></Link></Button>
        <SheetClose asChild><Button variant="outline" size="lg" className="h-12">Close</Button></SheetClose>
      </div>
    </SheetContent>
  </Sheet>;
}
