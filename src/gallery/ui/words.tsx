import { Fragment } from "react";

// A name of two words may break between them: one that long does not fit a narrow place.
export const words = (name: string) =>
  name.split(/(?=[A-Z])/).map((word) => (
    <Fragment key={word}>
      <wbr />
      {word}
    </Fragment>
  ));
