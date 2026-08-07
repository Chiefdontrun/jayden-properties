"use client";

// Visual only for this stage — filtering wires up to real data in Stage 5.
export default function FilterBar() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="flex w-full flex-col gap-3 rounded-2xl border border-hairline/70 bg-surface/60 p-3 shadow-lg shadow-black/20 backdrop-blur-xl sm:flex-row sm:items-center sm:gap-2 sm:p-2"
    >
      <div className="flex flex-[1.4] min-w-0 flex-col gap-1 px-2 py-1 sm:border-r sm:border-hairline/70">
        <label htmlFor="filter-location" className="font-data text-[10px] uppercase tracking-widest text-muted">
          Location
        </label>
        <input
          id="filter-location"
          type="text"
          placeholder="City or neighborhood"
          className="w-full min-w-0 bg-transparent font-body text-sm text-text placeholder:text-muted outline-none"
        />
      </div>

      <div className="flex flex-1 min-w-0 flex-col gap-1 px-2 py-1 sm:border-r sm:border-hairline/70">
        <label htmlFor="filter-price" className="font-data text-[10px] uppercase tracking-widest text-muted">
          Price
        </label>
        <select
          id="filter-price"
          defaultValue="any"
          className="bg-transparent font-body text-sm text-text outline-none"
        >
          <option value="any" className="bg-surface">Any Price</option>
          <option value="0-500000" className="bg-surface">Under GHS 500,000</option>
          <option value="500000-1000000" className="bg-surface">GHS 500,000 to 1,000,000</option>
          <option value="1000000+" className="bg-surface">GHS 1,000,000+</option>
        </select>
      </div>

      <div className="flex flex-1 min-w-0 flex-col gap-1 px-2 py-1 sm:border-r sm:border-hairline/70">
        <label htmlFor="filter-beds" className="font-data text-[10px] uppercase tracking-widest text-muted">
          Beds
        </label>
        <select
          id="filter-beds"
          defaultValue="any"
          className="bg-transparent font-body text-sm text-text outline-none"
        >
          <option value="any" className="bg-surface">Any</option>
          <option value="1" className="bg-surface">1+</option>
          <option value="2" className="bg-surface">2+</option>
          <option value="3" className="bg-surface">3+</option>
          <option value="4" className="bg-surface">4+</option>
        </select>
      </div>

      <div className="flex flex-1 min-w-0 flex-col gap-1 px-2 py-1">
        <label htmlFor="filter-sort" className="font-data text-[10px] uppercase tracking-widest text-muted">
          Sort
        </label>
        <select
          id="filter-sort"
          defaultValue="newest"
          className="bg-transparent font-body text-sm text-text outline-none"
        >
          <option value="newest" className="bg-surface">Newest</option>
          <option value="price-asc" className="bg-surface">Price: Low to High</option>
          <option value="price-desc" className="bg-surface">Price: High to Low</option>
        </select>
      </div>

      <button
        type="submit"
        className="shrink-0 rounded-xl bg-accent px-6 py-3 font-body text-sm font-semibold text-bg transition-colors hover:bg-accent-hover sm:rounded-lg"
      >
        Filter
      </button>
    </form>
  );
}
