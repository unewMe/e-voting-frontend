import { ControllerRenderProps } from "react-hook-form";

import { FormControl } from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ElectionBoard } from "@/features/election-boards/types";

export const BoardsSelect = ({
  field,
  list,
}: {
  field: ControllerRenderProps<
    {
      boardId: number;
    },
    "boardId"
  >;
  list: ElectionBoard[];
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
        {list.map((board) => (
          <SelectItem key={board.id} value={board.id.toString()}>
            Komisja {board.number}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
