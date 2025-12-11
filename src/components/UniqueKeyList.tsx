import type { ExampleItem } from "../types";

export function UniqueKeyList({ array }: { array: ExampleItem[] }) {
  return array.map((item) => {
    return <div key={item.id}>{item.name}</div>;
  });
}
