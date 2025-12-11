export const EXAMPLE_ARRAY = [
    { id: 1, name: "one" },
    { id: 2, name: "two" },
    { id: 3, name: "three" },

] satisfies ExampleItem[];

export type ExampleItem = {
  id: number;
  name: string;
};