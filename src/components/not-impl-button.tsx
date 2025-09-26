import { Button } from "./ui/button";

export function NotImplementedButton({ label }: { label: string }) {
  return (
    <div className="group relative">
      <Button disabled={true}>{label}</Button>
      <div className="absolute bottom-full mb-2 hidden w-max rounded bg-gray-700 p-2 text-sm text-white group-hover:block">
        Nie zaimplementowane
      </div>
    </div>
  );
}
