import React, { useEffect, useRef } from "react";

import "katex/dist/katex.min.css";
import Latex from "react-latex-next";

const LatexRender = ({ latex }) => {

const formattedLatex = latex.startsWith("$") && latex.endsWith("$") ? latex : `$${latex}$`;

  return (
    <div>
      <p>
        <Latex displayMode>{formattedLatex}</Latex>
      </p>
    </div>
  );
};

export default LatexRender;
