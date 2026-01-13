export default function ApplicationLogo(props) {
    // Simple, neutral blue mark and text to avoid Laravel branding
    // The svg uses 100x100 viewBox and the wrapper controls the size so it scales correctly.
    return (
        <div {...props}>
            <div className="flex items-center justify-center h-full w-full">
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" role="img" aria-label="Ecom logo">
                    <defs>
                        <linearGradient id="g" x1="0" x2="1">
                            <stop offset="0%" stopColor="#2563EB" />
                            <stop offset="100%" stopColor="#1E40AF" />
                        </linearGradient>
                    </defs>

                    {/* Circle mark centered */}
                    <circle cx="50" cy="40" r="32" fill="url(#g)" />

                    {/* Simple 'E' mark made of three bars, centered inside the circle */}
                    <g transform="translate(50,40)" fill="#ffffff">
                        <rect x="-18" y="-10" width="36" height="6" rx="1" />
                        <rect x="-18" y="0" width="36" height="6" rx="1" />
                        <rect x="-18" y="10" width="24" height="6" rx="1" />
                    </g>

                    {/* Text below the mark */}
                    <text x="50" y="86" fill="#1E3A8A" fontWeight="700" fontSize="12" textAnchor="middle">Ecom</text>
                </svg>
            </div>
        </div>
    );
} 
