import { ControllerRenderProps } from "react-hook-form";

import { FormControl } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Constituency } from "../types";

export const ConstituencySelect = ({
  field,
  list,
}: {
  field: ControllerRenderProps<
    {
      constituencyId: number;
    },
    "constituencyId"
  >;
  list: Constituency[];
}) => {
  return (
    <Select
      onValueChange={field.onChange}
      defaultValue={field.value.toString()}
    >
      <FormControl>
        <SelectTrigger>
          <SelectValue placeholder="" />
        </SelectTrigger>
      </FormControl>
      <SelectContent>
        {list.map((c) => (
          <SelectItem key={c.id} value={c.id.toString()}>
            {c.constituencyNumber} - {c.name} - {c.votingType}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
