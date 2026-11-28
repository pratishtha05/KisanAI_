"""Agmarknet-calibrated regional mandi data & MSP benchmarks for KisanAI."""

from typing import Dict, List, Optional, Tuple

COMMODITY_ALIASES: Dict[str, str] = {
    "wheat": "Wheat",
    "rice": "Rice (Paddy)",
    "paddy": "Rice (Paddy)",
    "rice (paddy)": "Rice (Paddy)",
    "corn": "Maize",
    "maize": "Maize",
    "corn/maize": "Maize",
    "potato": "Potato",
    "tomato": "Tomato",
    "sugarcane": "Sugarcane",
    "apple": "Apple",
    "tea": "Tea",
    "cassava": "Cassava",
    "tapioca": "Cassava",
    "cotton": "Cotton",
    "mustard": "Mustard",
    "onion": "Onion",
    "soybean": "Soybean",
}

COMMODITY_PROFILES: Dict[str, Dict] = {
    "Wheat": {"base_price": 2480.0, "spread_pct": 0.055, "volatility": 0.012, "variety": "Sharbati / Lokwan", "msp": 2425.0},
    "Rice (Paddy)": {"base_price": 2360.0, "spread_pct": 0.06, "volatility": 0.013, "variety": "PR-126 / Common", "msp": 2300.0},
    "Maize": {"base_price": 2290.0, "spread_pct": 0.07, "volatility": 0.018, "variety": "Yellow Hybrid", "msp": 2225.0},
    "Potato": {"base_price": 1680.0, "spread_pct": 0.14, "volatility": 0.036, "variety": "Jyoti / Kufri Bahar", "msp": None},
    "Tomato": {"base_price": 2450.0, "spread_pct": 0.19, "volatility": 0.055, "variety": "Hybrid Desi", "msp": None},
    "Sugarcane": {"base_price": 365.0, "spread_pct": 0.04, "volatility": 0.008, "variety": "Co-0238 (FRP Benchmark)", "msp": 340.0},
    "Apple": {"base_price": 7600.0, "spread_pct": 0.13, "volatility": 0.028, "variety": "Royal Delicious (Grade A)", "msp": None},
    "Tea": {"base_price": 18500.0, "spread_pct": 0.08, "volatility": 0.016, "variety": "CTC Leaf Auction Avg", "msp": None},
    "Cassava": {"base_price": 1420.0, "spread_pct": 0.10, "volatility": 0.022, "variety": "H-226 Industrial", "msp": None},
    "Cotton": {"base_price": 7380.0, "spread_pct": 0.065, "volatility": 0.017, "variety": "Long Staple (Kapas)", "msp": 7521.0},
    "Mustard": {"base_price": 5920.0, "spread_pct": 0.06, "volatility": 0.016, "variety": "Black Sarson", "msp": 5950.0},
    "Onion": {"base_price": 2780.0, "spread_pct": 0.18, "volatility": 0.048, "variety": "Nasik Red", "msp": None},
    "Soybean": {"base_price": 4760.0, "spread_pct": 0.06, "volatility": 0.018, "variety": "Yellow JS-335", "msp": 4892.0},
}

STATE_MANDIS: Dict[str, List[Tuple[str, str, float]]] = {
    "Punjab": [
        ("Khanna Mandi", "Ludhiana", 1.03),
        ("Ludhiana Grain Market", "Ludhiana", 1.01),
        ("Amritsar APMC", "Amritsar", 0.99),
        ("Patiala Anaj Mandi", "Patiala", 1.00),
        ("Jalandhar APMC", "Jalandhar", 0.98),
    ],
    "Haryana": [
        ("Karnal Anaj Mandi", "Karnal", 1.02),
        ("Kurukshetra APMC", "Kurukshetra", 1.01),
        ("Hisar Mandi", "Hisar", 0.98),
        ("Sirsa Grain Market", "Sirsa", 0.99),
        ("Panipat APMC", "Panipat", 1.03),
    ],
    "Uttar Pradesh": [
        ("Meerut APMC", "Meerut", 1.02),
        ("Agra Mandi", "Agra", 0.99),
        ("Lucknow Naveen Mandi", "Lucknow", 1.01),
        ("Kanpur Chakarpur Mandi", "Kanpur", 1.00),
        ("Varanasi Paharia Mandi", "Varanasi", 0.97),
    ],
    "Maharashtra": [
        ("Lasalgaon APMC", "Nashik", 1.04),
        ("Pune Gultekdi Market", "Pune", 1.03),
        ("Nashik APMC", "Nashik", 1.00),
        ("Nagpur Kalamna Mandi", "Nagpur", 0.98),
        ("Solapur APMC", "Solapur", 0.97),
    ],
    "Madhya Pradesh": [
        ("Indore Devi Ahilya Mandi", "Indore", 1.03),
        ("Ujjain Krishi Upaj Mandi", "Ujjain", 1.01),
        ("Bhopal Karond Mandi", "Bhopal", 0.99),
        ("Sehore Mandi", "Sehore", 1.00),
        ("Jabalpur APMC", "Jabalpur", 0.97),
    ],
    "Rajasthan": [
        ("Kota Bhama Shah Mandi", "Kota", 1.02),
        ("Jaipur Muhana Mandi", "Jaipur", 1.03),
        ("Alwar Krishi Mandi", "Alwar", 1.00),
        ("Sri Ganganagar Mandi", "Sri Ganganagar", 0.99),
        ("Jodhpur APMC", "Jodhpur", 0.98),
    ],
    "Gujarat": [
        ("Rajkot Bedi APMC", "Rajkot", 1.02),
        ("Ahmedabad APMC", "Ahmedabad", 1.03),
        ("Unjha APMC", "Mehsana", 1.01),
        ("Gondal APMC", "Rajkot", 0.99),
        ("Surat APMC", "Surat", 1.00),
    ],
    "Himachal Pradesh": [
        ("Shimla (Dhalli) APMC", "Shimla", 1.04),
        ("Solan Sabzi Mandi", "Solan", 1.02),
        ("Parwanoo Terminal Market", "Solan", 1.03),
        ("Kullu (Bhuntar) Mandi", "Kullu", 0.99),
        ("Mandi (Kangni) APMC", "Mandi", 0.98),
    ],
    "Bihar": [
        ("Patna Bazar Samiti", "Patna", 1.02),
        ("Muzaffarpur APMC", "Muzaffarpur", 1.00),
        ("Bhagalpur Mandi", "Bhagalpur", 0.98),
        ("Gaya APMC", "Gaya", 0.99),
        ("Purnia Gulabbagh Mandi", "Purnia", 0.97),
    ],
    "West Bengal": [
        ("Howrah / Kolkata Posta", "Kolkata", 1.04),
        ("Hooghly (Sheoraphuli)", "Hooghly", 1.01),
        ("Siliguri Regulated Market", "Darjeeling", 1.02),
        ("Bardhaman APMC", "Purba Bardhaman", 0.99),
        ("Malda APMC", "Malda", 0.97),
    ],
    "Karnataka": [
        ("Bengaluru Yeshwanthpur APMC", "Bengaluru", 1.04),
        ("Hubballi Amargol APMC", "Dharwad", 1.01),
        ("Mysuru Bandipalya APMC", "Mysuru", 1.00),
        ("Belagavi APMC", "Belagavi", 0.99),
        ("Davangere APMC", "Davangere", 0.98),
    ],
    "Tamil Nadu": [
        ("Coimbatore Uzhavar Sandhai", "Coimbatore", 1.03),
        ("Madurai Mattuthavani", "Madurai", 1.01),
        ("Salem Regulated Market", "Salem", 1.00),
        ("Erode Market Committee", "Erode", 1.02),
        ("Thanjavur APMC", "Thanjavur", 0.98),
    ],
    "Kerala": [
        ("Ernakulam Market", "Ernakulam", 1.03),
        ("Thrissur Wholesale Market", "Thrissur", 1.01),
        ("Thiruvananthapuram Chalai", "Thiruvananthapuram", 1.02),
        ("Kozhikode Valiyangadi", "Kozhikode", 1.00),
        ("Palakkad Regulated Market", "Palakkad", 0.98),
    ],
    "Assam": [
        ("Guwahati Fancy Bazar", "Kamrup", 1.03),
        ("Jorhat Wholesale Market", "Jorhat", 1.01),
        ("Dibrugarh Regulated Market", "Dibrugarh", 1.00),
        ("Silchar APMC", "Cachar", 0.98),
        ("Nagaon APMC", "Nagaon", 0.97),
    ],
}

STATE_MULTIPLIERS: Dict[str, float] = {
    "Punjab": 1.02,
    "Haryana": 1.01,
    "Uttar Pradesh": 0.99,
    "Maharashtra": 1.03,
    "Madhya Pradesh": 0.98,
    "Rajasthan": 0.99,
    "Gujarat": 1.01,
    "Himachal Pradesh": 1.04,
    "Bihar": 0.96,
    "West Bengal": 1.00,
    "Karnataka": 1.02,
    "Tamil Nadu": 1.02,
    "Kerala": 1.03,
    "Assam": 0.99,
}


def normalize_commodity(raw: Optional[str]) -> str:
    if not raw or not raw.strip():
        return "Wheat"
    cleaned = raw.strip().lower()
    if cleaned in COMMODITY_ALIASES:
        return COMMODITY_ALIASES[cleaned]
    for key, canonical in COMMODITY_ALIASES.items():
        if key in cleaned or cleaned in key:
            return canonical
    return "Wheat"


def normalize_state(raw: Optional[str]) -> str:
    if not raw or not raw.strip():
        return "Punjab"
    cleaned = raw.strip().lower()
    for state in STATE_MANDIS:
        if state.lower() == cleaned or cleaned in state.lower():
            return state
    return raw.strip().title()
