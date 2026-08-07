export default function SearchBar() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="flex w-full flex-col gap-3 rounded-2xl border border-hairline/70 bg-surface/60 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:flex-row sm:items-center sm:gap-2 sm:p-2"
    >
      <div className="flex flex-1 min-w-0 flex-col gap-1 px-2 py-1 sm:border-r sm:border-hairline/70">
        <label htmlFor="property-type" className="font-data text-[10px] uppercase tracking-widest text-muted">
          Type
        </label>
        <select
          id="property-type"
          defaultValue="all"
          className="bg-transparent font-body text-sm text-text outline-none"
        >
          <option value="all" className="bg-surface">All Property Types</option>
          <option value="sale" className="bg-surface">For Sale</option>
          <option value="rent" className="bg-surface">For Rent</option>
          <option value="land" className="bg-surface">Land</option>
          <option value="short-stay" className="bg-surface">Short Stay</option>
        </select>
      </div>

      <div className="flex flex-[1.4] min-w-0 flex-col gap-1 px-2 py-1 sm:border-r sm:border-hairline/70">
        <label htmlFor="location" className="font-data text-[10px] uppercase tracking-widest text-muted">
          Location
        </label>
        <input
          id="location"
          type="text"
          placeholder="City or neighborhood"
          className="w-full min-w-0 bg-transparent font-body text-sm text-text placeholder:text-muted outline-none"
        />
      </div>

      <div className="flex flex-1 min-w-0 flex-col gap-1 px-2 py-1">
        <label htmlFor="price-range" className="font-data text-[10px] uppercase tracking-widest text-muted">
          Price
        </label>
        <select
          id="price-range"
          defaultValue="any"
          className="bg-transparent font-body text-sm text-text outline-none"
        >
          <option value="any" className="bg-surface">Any Price</option>
          <option value="0-500000" className="bg-surface">Under GHS 500,000</option>
          <option value="500000-1000000" className="bg-surface">GHS 500,000 to 1,000,000</option>
          <option value="1000000+" className="bg-surface">GHS 1,000,000+</option>
        </select>
      </div>

      <button
        type="submit"
        className="shrink-0 rounded-xl bg-accent px-6 py-3 font-body text-sm font-semibold text-bg transition-colors hover:bg-accent-hover sm:rounded-lg"
      >
        Search
      </button>
    </form>
  );
}
