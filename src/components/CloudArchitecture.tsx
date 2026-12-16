function CloudArchitecture() {
    const nodes = [
        { x: 170, y: 40, label: 'Network' },
        { x: 55, y: 140, label: 'Compute' },
        { x: 285, y: 140, label: 'Security' },
        { x: 90, y: 250, label: 'Storage' },
        { x: 250, y: 250, label: 'Terminal' },
    ]

    return (
        <svg
            className="cloud-architecture"
            viewBox="0 0 340 300"
            aria-hidden="true"
            focusable="false"
        >
            <circle
                cx="170"
                cy="140"
                r="100"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.15"
                strokeDasharray="5 6"
            />

            {nodes.map(({ x, y, label }) => (
                <g key={label}>
                    <path
                        d={`M170 140 L${x} ${y}`}
                        stroke="currentColor"
                        strokeDasharray="4 4"
                        opacity="0.6"
                    />
                    <rect
                        x={x - 40}
                        y={y - 24}
                        width="80"
                        height="48"
                        rx="8"
                        fill="var(--code-bg)"
                        stroke="currentColor"
                    />
                    <text
                        x={x}
                        y={y + 4}
                        textAnchor="middle"
                        fill="var(--text-h)"
                        fontSize="11"
                    >
                        {label}
                    </text>
                </g>
            ))}

            <rect
                x="112"
                y="100"
                width="116"
                height="80"
                rx="14"
                fill="var(--code-bg)"
                stroke="currentColor"
            />

            <path
                d="M151 145 H190 A12 12 0 0 0 191 121
           A20 20 0 0 0 153 124
           A11 11 0 0 0 151 145Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            />

            <text
                x="170"
                y="165"
                textAnchor="middle"
                fill="var(--text-h)"
                fontSize="12"
            >
                CLOUD
            </text>
        </svg>
    )
}

export default CloudArchitecture