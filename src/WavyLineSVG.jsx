import React, { forwardRef } from 'react';

const WavyLineSVG = forwardRef((props, ref) => {
  return (
    <svg 
      viewBox="0 0 600 1190" 
      preserveAspectRatio="none" 
      className="wavy-line-svg"
    >
      <path 
        ref={ref} 
        id="wavy-path"
       d="M327.816 2.37305C469.66 49.373 730.816 149.373 530.816 247.873C330.816 346.373 3.31847 345.873 3.31847 471.873C3.31846 597.873 87.3128 621.708 369.816 646.873C652.319 672.038 610.316 864.373 509.816 906.373C409.316 948.373 -18.6843 905.873 3.31847 1070.87C25.3213 1235.87 408.816 1189.37 369.816 1332.37"
        fill="none" 
        stroke="#5c5544" 
        strokeWidth="2"
      />
    </svg>
  );
});

export default WavyLineSVG;

