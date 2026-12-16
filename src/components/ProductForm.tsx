import { Plus, Search } from "lucide-react";

interface ProductFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  iconSize: number
}
function ProductForm({ value, onChange, onSubmit, iconSize }: ProductFormProps) {
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="flex items-center gap-2.5 pb-5 pt-2.5"
      >
        <div className="relative min-w-0 flex-1">
          <Search
            size={iconSize}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ios-label3"
          />
          {/* text-base (16px): sotto questa misura iOS ingrandisce la pagina quando tocchi il campo */}
          <input
            className="h-11 w-full rounded-[14px] bg-ios-elevated pl-[42px] pr-4 text-base text-white outline-none transition placeholder:text-ios-label3 focus:bg-ios-secondary focus:ring-2 focus:ring-ios-blue"
            type="text"
            aria-label="Nuovo prodotto"
            placeholder="Aggiungi un prodotto..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
        <button
          aria-label="Aggiungi"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br from-ios-blue to-[#0066cc] shadow-[0_4px_14px_rgba(10,132,255,0.4)] transition active:scale-90"
          type="submit"
        >
          <Plus size={iconSize} />
        </button>
      </form>
    </>
  );
}

export default ProductForm;
