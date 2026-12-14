/**
 * Raw source text of every component and category stylesheet, bundled as strings for the Code tab.
 * Keys look like "/src/components/buttons/magnetic-button.tsx".
 */
const rawFiles = import.meta.glob("/src/components/**/*.{tsx,css}", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

/** Source of the component file at a registry path such as "src/components/buttons/magnetic-button.tsx". */
export async function loadComponentSource(componentPath: string): Promise<string> {
  const load = rawFiles[`/${componentPath}`];
  if (!load) throw new Error(`No source bundled for ${componentPath}`);
  return load();
}

/** Stylesheet that sits next to a component, if its category has one. */
export async function loadCategoryStyles(componentPath: string): Promise<{ path: string; css: string } | null> {
  const directory = componentPath.slice(0, componentPath.lastIndexOf("/"));
  const key = Object.keys(rawFiles).find((file) => file.startsWith(`/${directory}/`) && file.endsWith(".css"));
  if (!key) return null;
  return { path: key.slice(1), css: await rawFiles[key]() };
}
