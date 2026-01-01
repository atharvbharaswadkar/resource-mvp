import { MOCK_SHOPS, SKILLS_MAP } from '../data/mockData';

export const findMatchingShops = (issueType) => {
    const necessarySkills = SKILLS_MAP[issueType] || [];

    if (necessarySkills.length === 0) return [];

    return MOCK_SHOPS.filter(shop =>
        shop.skills.some(skill => necessarySkills.includes(skill))
    );
};
