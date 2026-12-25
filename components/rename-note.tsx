import { formerName } from "@/lib/data";

/** Says a brand changed its name, wherever one of `brands` did. Otherwise nothing. */
export function RenameNote({ category, brands }: { category: string; brands: string[] }) {
  return [...new Set(brands)].map((brand) => {
    const former = formerName(category, brand);
    return former && (
      <p className="cmp-note" key={brand}>
        {brand} is the new name for {former}. Older answers say {former}, and both names are counted together.
      </p>
    );
  });
}
