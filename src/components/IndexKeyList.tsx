import type { ExampleItem } from "../const";


export function IndexKeyList({ array }: { array: ExampleItem[] }) {
  return array.map((item, index) => {
    return <div key={index}>{item.name}</div>;
  });
}
