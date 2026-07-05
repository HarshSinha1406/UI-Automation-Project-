export const SearchLocators = {
  searchInput: "//input[@role='searchbox' or contains(@name,'search') or contains(@placeholder,'Search')]",
  searchResultsContainer: "//main//search | //main[contains(@class,'search')] | //section[contains(@class,'search')]",
} as const;

export type SearchLocatorKey = keyof typeof SearchLocators;
