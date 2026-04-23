import { useState } from "react";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const cuisines = ["All", "Burgers", "Pizza", "Sushi", "Tacos", "Desserts"];
const prices = ["$", "$$", "$$$"];

export const SearchSection = () => {
  const [cuisine, setCuisine] = useState("All");
  const [price, setPrice] = useState("$$");
  const [openC, setOpenC] = useState(false);
  const [openP, setOpenP] = useState(false);

  return (
    <section className="container -mt-6 md:-mt-10 relative z-10">
      <div className="rounded-3xl bg-card border border-border shadow-soft p-3 md:p-4 flex flex-col md:flex-row gap-3 items-stretch">
        <div className="flex items-center gap-3 flex-1 px-4">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search restaurants or dishes…"
            aria-label="Search restaurants or dishes"
            className="flex-1 bg-transparent outline-none py-3 text-base placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex gap-2 px-1">
          <Dropdown label={cuisine} open={openC} setOpen={setOpenC} options={cuisines} onSelect={setCuisine} />
          <Dropdown label={price} open={openP} setOpen={setOpenP} options={prices} onSelect={setPrice} icon={<SlidersHorizontal className="w-4 h-4" />} />
        </div>

        <Button size="lg" className="rounded-2xl bg-gradient-primary text-primary-foreground h-12 px-6 shadow-glow">
          Search
        </Button>
      </div>
    </section>
  );
};

interface DropdownProps {
  label: string;
  open: boolean;
  setOpen: (v: boolean) => void;
  options: string[];
  onSelect: (v: string) => void;
  icon?: React.ReactNode;
}

const Dropdown = ({ label, open, setOpen, options, onSelect, icon }: DropdownProps) => (
  <div className="relative">
    <button
      onClick={() => setOpen(!open)}
      className="h-12 px-4 rounded-2xl border border-border bg-secondary hover:bg-muted transition-colors text-sm font-semibold flex items-center gap-2"
    >
      {icon}
      {label}
      <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
    </button>
    {open && (
      <div className="absolute top-full mt-2 right-0 min-w-40 rounded-xl border border-border bg-popover shadow-soft p-1.5 animate-fade-in z-20">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => {
              onSelect(o);
              setOpen(false);
            }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-secondary transition-colors"
          >
            {o}
          </button>
        ))}
      </div>
    )}
  </div>
);
