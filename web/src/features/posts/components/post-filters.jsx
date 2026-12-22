"use client";

import { useState } from "react";
import { Filter, RotateCcw, Search } from "lucide-react";
import { MAX_FILTER_PRICE, SORT_OPTIONS } from "@/features/posts/constants";
import { DEFAULT_FILTERS } from "@/features/posts/filter-posts";
import { useCategories } from "@/features/posts/use-categories";
import { Field } from "@/components/form/field";
import { OptionSelect } from "@/components/form/option-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";

/** The controls themselves, used by both the sidebar and the mobile drawer. */
function FilterFields({ value, onChange }) {
  const set = (key) => (next) => onChange({ ...value, [key]: next });
  const [min, max] = value.price;
  const categories = useCategories();
  const categoryOptions = [
    { value: "all", label: "All Categories" },
    ...categories.map((c) => ({ value: c, label: c })),
  ];

  return (
    <div className="grid gap-5">
      <div className="relative">
        <Search className="absolute top-2 left-2.5 size-4 text-muted-foreground" />
        <Input
          aria-label="Search"
          className="pl-8"
          placeholder="Search by title..."
          value={value.search}
          onChange={(e) => set("search")(e.target.value)}
        />
      </div>
      <Field label="Category">
        <OptionSelect
          aria-label="Category"
          options={categoryOptions}
          value={value.category}
          onChange={set("category")}
        />
      </Field>
      <Field label="Price Range (LKR)">
        <p className="text-sm font-semibold text-primary">
          {min.toLocaleString()} – {max.toLocaleString()}
          {max >= MAX_FILTER_PRICE && "+"}
        </p>
        <Slider
          aria-label="Price range"
          className="py-2"
          min={0}
          max={MAX_FILTER_PRICE}
          step={500}
          value={value.price}
          onValueChange={set("price")}
        />
      </Field>
      <Field label="Sort By">
        <OptionSelect
          aria-label="Sort by"
          options={SORT_OPTIONS}
          value={value.sort}
          onChange={set("sort")}
        />
      </Field>
      <Button variant="outline" size="lg" onClick={() => onChange(DEFAULT_FILTERS)}>
        <RotateCcw /> Reset
      </Button>
    </div>
  );
}

export default function PostFilters(props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className="sticky top-20 hidden w-72 shrink-0 self-start rounded-xl border bg-card p-5 shadow-sm md:block">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">
          <Filter className="size-5 text-primary" /> Filters & Sorting
        </h2>
        <FilterFields {...props} />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            size="icon"
            aria-label="Filters"
            className="fixed right-5 bottom-20 z-30 size-12 rounded-full shadow-lg md:hidden"
          >
            <Filter className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent aria-describedby={undefined} className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Filters & Sorting</SheetTitle>
          </SheetHeader>
          <div className="grid gap-3 px-4 pb-4">
            <FilterFields {...props} />
            <SheetClose asChild>
              <Button size="lg">Show results</Button>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
