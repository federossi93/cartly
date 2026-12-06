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
        className="p-6 flex gap-4 justify-center relative flex-1"
      >
        <Search
          size={iconSize}
          className="absolute left-8 top-1/2 -translate-y-1/2 text-white"
        />
        <input
          className="bg-gray-800 rounded-md h-12 flex-1 text-white pl-10"
          type="text"
          aria-label="Nuovo prodotto"
          placeholder="Aggiungi un prodotto..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <button
          aria-label="Aggiungi"
          className="cursor-pointer bg-blue-300 flex items-center justify-center w-12 rounded-md"
          type="submit"
        >
          <Plus size={iconSize} />
        </button>
      </form>
    </>
  );
}

export default ProductForm;
