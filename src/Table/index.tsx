import type { ChangeEvent } from "react";
import { denominations } from "../constants";
import { usdFormatter } from "../helpers";
import {
  selectTotal,
  setValue,
  useAppDispatch,
  useAppSelector,
} from "../store";
import { Row } from "./Row";

export const Table = () => {
  const total = useAppSelector(selectTotal);
  const dispatch = useAppDispatch();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    dispatch(setValue({ [name]: Number(value) }));
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Denomination</th>
          <th>Amount</th>
          <th>Total</th>
        </tr>
      </thead>

      <tbody>
        {denominations.map(({ name, label, selector }) => (
          <Row
            key={name}
            name={name}
            label={label}
            onChange={handleChange}
            selector={selector}
          />
        ))}

        <tr>
          <td></td>
          <td></td>
          <td id="totalSum">{usdFormatter.format(total)}</td>
        </tr>
      </tbody>
    </table>
  );
};
