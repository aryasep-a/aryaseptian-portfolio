interface FlowNode {
  label: string;
  sublabel?: string;
  accent?: boolean;
}

export function FlowDiagram({
  nodes,
  caption,
}: {
  nodes: FlowNode[];
  caption: string;
}) {
  const width = 920;
  const gap = 16;
  const boxW = (width - gap * (nodes.length - 1)) / nodes.length;
  const boxH = 118;
  const top = 34;

  return (
    <figure className="flow-figure">
      <svg
        viewBox={`0 0 ${width} ${top + boxH + 42}`}
        role="img"
        aria-label={caption}
        className="flow-svg"
      >
        <defs>
          <marker
            id="flow-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
          </marker>
        </defs>
        {nodes.map((node, index) => {
          const x = index * (boxW + gap);
          return (
            <g key={node.label}>
              {index > 0 && (
                <line
                  x1={x - gap + 2}
                  y1={top + boxH / 2}
                  x2={x - 6}
                  y2={top + boxH / 2}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  markerEnd="url(#flow-arrow)"
                />
              )}
              <rect
                x={x}
                y={top}
                width={boxW}
                height={boxH}
                rx="2"
                className={
                  node.accent ? "flow-box flow-box--accent" : "flow-box"
                }
              />
              <text
                x={x + boxW / 2}
                y={top + 42}
                textAnchor="middle"
                className="flow-label"
              >
                {node.label}
              </text>
              {node.sublabel && (
                <text
                  x={x + boxW / 2}
                  y={top + 72}
                  textAnchor="middle"
                  className="flow-sub"
                >
                  {node.sublabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function LadderDiagram({ caption }: { caption: string }) {
  const steps = [
    { size: "50M", note: "baseline / smoke" },
    { size: "100M", note: "tengah ladder" },
    { size: "200M", note: "target Gen 1" },
  ];

  return (
    <figure className="ladder-figure">
      <div className="ladder" role="img" aria-label={caption}>
        {steps.map((step, index) => (
          <div className="ladder-row" key={step.size}>
            <div className="ladder-box">
              <strong>{step.size}</strong>
              <span>{step.note}</span>
            </div>
            {index < steps.length - 1 && (
              <div className="ladder-link" aria-hidden="true">
                ↓ <span>repretrain</span>
              </div>
            )}
          </div>
        ))}
        <div className="ladder-foot">
          satu korpus · DataTrove CPU · tokenizer 32k publik
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}