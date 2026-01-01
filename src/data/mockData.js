export const SKILLS_MAP = {
    'iPhone Screen': ['mobile-repair', 'apple-specialist'],
    'Android Screen': ['mobile-repair', 'android-specialist'],
    'iPhone Battery': ['mobile-repair', 'battery-specialist'],
    'Laptop Screen': ['laptop-repair', 'screen-specialist'],
    'Laptop Keyboard': ['laptop-repair'],
    'General Diagnosis': ['mobile-repair', 'laptop-repair']
};

export const MOCK_SHOPS = [
    {
        id: 1,
        name: "TechFix Bangalore",
        location: "Koramangala",
        skills: ["mobile-repair", "apple-specialist"],
        rating: 4.8
    },
    {
        id: 2,
        name: "Laptop Medics",
        location: "Indiranagar",
        skills: ["laptop-repair", "screen-specialist"],
        rating: 4.5
    },
    {
        id: 3,
        name: "Green Electronics Recycle",
        location: "Jayanagar",
        skills: ["recycle", "general-repair"],
        rating: 4.9
    },
    {
        id: 4,
        name: "Mobile Master",
        location: "HSR Layout",
        skills: ["mobile-repair", "android-specialist", "battery-specialist"],
        rating: 4.2
    }
];
