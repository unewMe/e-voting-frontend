import { ControllerRenderProps } from "react-hook-form";

import { FormControl } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ElectionCommittee } from "@/features/candidates/types";

export const ComiteesSelect = ({
  field,
  list,
}: {
  field: ControllerRenderProps<
    {
      comitteeId: number | "BRAK";
    },
    "comitteeId"
  >;
  list: ElectionCommittee[];
}) => {
  return (
    <Select
      onValueChange={field.onChange}
      defaultValue={field.value.toString()}
    >
      <FormControl>
        <SelectTrigger>
          <SelectValue placeholder="Komitet wyborczy" />
        </SelectTrigger>
      </FormControl>
      <SelectContent>
        <SelectItem value={"BRAK"}>Brak</SelectItem>
        {list.map((comittee) => (
          <SelectItem key={comittee.id} value={comittee.id.toString()}>
            {comittee.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
