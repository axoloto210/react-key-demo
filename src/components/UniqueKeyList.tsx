import type { ExampleItem } from "../const";


export function UniqueKeyList({ array }: { array: ExampleItem[] }) {
  return array.map((item) => {
    return <div key={item.id}>{item.name}</div>;
  });
}
