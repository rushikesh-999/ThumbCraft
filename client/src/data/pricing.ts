import type { IPricing } from "../types";

export const pricingData: IPricing[] = [
    {
        name: "Basic",
        price: 29,
        period: "month",
        features: [
            "50 AI generations per month",
            "Basic Templates",
            "Standared Resolution",
            "No Watermark",
        ],
        mostPopular: false
    },
    {
        name: "Pro",
        price: 79,
        period: "month",
        features: [
            "Unlimited AI thumbnail generations",
            "Premium Templates",
            "4k Resolution",
            "Custom fonts & colors",
        ],
        mostPopular: true
    },
    {
        name: "Enterprise",
        price: 199,
        period: "month",
        features: [
            "API Access ",
            "Everything in Pro",
            "Custom Branding",
            "Team Collaboration",
        ],
        mostPopular: false
    }
];