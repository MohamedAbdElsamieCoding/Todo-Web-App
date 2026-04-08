import { Search } from "lucide-react";
import { useState, type SubmitEvent } from "react";

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  filter: string;
  setFilter: (val: string) => void;
}

const SearchBar = ({
  searchQuery,
  setSearchQuery,
  filter,
  setFilter,
}: SearchBarProps) => {
  const [options] = useState([
    { id: 1, label: "All", value: "all" },
    { id: 2, label: "Complete", value: "complete" },
    { id: 3, label: "Incomplete", value: "incomplete" },
  ]);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <section className="w-full elements-center pb-2">
      <div className="flex flex-col flex-wrap gap-2 md:flex-row pt-10 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="relative flex flex-1 items-center"
        >
          <label htmlFor="search" className="sr-only"></label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder=" Search note..."
            className="w-full py-2 pl-4 pr-10 border-2 border-primary rounded-xl focus:outline-none focus:ring-0 dark:text-secondary"
          />
          <Search className="absolute right-3 w-5 h-5 text-primary" />
        </form>
        {/* Select */}
        <div className="flex items-center justify-center gap-2 shrink-0">
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="appearance-none bg-primary rounded-md py-2 px-4 pr-10 text-white dark:text-secondary font-semibold uppercase outline-none cursor-pointer"
            >
              {options.map((option) => {
                return (
                  <option
                    key={option.id}
                    value={option.value}
                    className="rounded-md font-semibold uppercase dark:text-secondary"
                  >
                    {option.label}
                  </option>
                );
              })}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white dark:text-secondary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchBar;
