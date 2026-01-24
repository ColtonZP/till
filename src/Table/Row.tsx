import type { FC, HTMLProps } from "react";
import { usdFormatter } from "../helpers.ts";
import { type RootState, useAppSelector } from "../store";

type Props = HTMLProps<HTMLInputElement> & {
  selector: (state: RootState) => { value: number; total: number };
};

export const Row: FC<Props> = ({ label, selector, ...props }) => {
  const { value, total } = useAppSelector(selector);

  return (
    <tr>
      <td>{label}</td>

      <td>
        <input {...props} type="number" value={value} />
      </td>

      <td id="total">{usdFormatter.format(total)}</td>
    </tr>
  );
};
