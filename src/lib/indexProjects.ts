import { projects } from './data';

// Index content from Figma frame 3725:2268. The existing galleries remain
// placeholders until photography and project detail content are supplied.
const records = [
	{
		"title": "HOTEL OREMA",
		"type": "HOTELIER",
		"status": "WIP",
		"year": 2026
	},
	{
		"title": "VILLA P.",
		"type": "RÉSIDENTIEL",
		"status": "WIP",
		"year": 2026
	},
	{
		"title": "D&G",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2025
	},
	{
		"title": "LABOUBOU",
		"type": "RÉSIDENTIEL",
		"status": "WIP",
		"year": 2025
	},
	{
		"title": "BOURBONNIÈRE",
		"type": "RÉSIDENTIEL",
		"status": "WIP",
		"year": 2025
	},
	{
		"title": "ST-DOMINIQUE",
		"type": "RÉSIDENTIEL",
		"status": "WIP",
		"year": 2025
	},
	{
		"title": "1170BL9",
		"type": "MULTI-RÉSIDENTIEL",
		"status": "WIP",
		"year": 2025
	},
	{
		"title": "MODULOR",
		"type": "AFFAIRE",
		"status": "WIP",
		"year": 2025
	},
	{
		"title": "KURAMA",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2024
	},
	{
		"title": "SERVITECH",
		"type": "AFFAIRE",
		"status": "COMPLETE",
		"year": 2024
	},
	{
		"title": "222GM",
		"type": "AFFAIRE",
		"status": "COMPLETE",
		"year": 2024
	},
	{
		"title": "PC2",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2024
	},
	{
		"title": "BLN",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2024
	},
	{
		"title": "BLT",
		"type": "AFFAIRE",
		"status": "RIP",
		"year": 2024
	},
	{
		"title": "979DB",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2023
	},
	{
		"title": "300ML",
		"type": "AFFAIRE",
		"status": "COMPLETE",
		"year": 2022
	},
	{
		"title": "1165 HALL",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2022
	},
	{
		"title": "875 CHAREST",
		"type": "AFFAIRE",
		"status": "COMPLETE",
		"year": 2022
	},
	{
		"title": "KURAMA",
		"type": "RÉSIDENTIEL",
		"status": "WIP",
		"year": 2022
	},
	{
		"title": "S#150",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2022
	},
	{
		"title": "475GA",
		"type": "AFFAIRE",
		"status": "COMPLETE",
		"year": 2021
	},
	{
		"title": "437GA",
		"type": "MULTI-RÉSIDENTIEL",
		"status": "WIP",
		"year": 2021
	},
	{
		"title": "HRF",
		"type": "MULTI-RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2021
	},
	{
		"title": "ST-ÉLIE",
		"type": "RÉSIDENTIEL",
		"status": "RIP",
		"year": 2021
	},
	{
		"title": "JUMI",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2021
	},
	{
		"title": "7440",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2020
	},
	{
		"title": "426STL",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2020
	},
	{
		"title": "DENISE 1.0",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2020
	},
	{
		"title": "KURAMA",
		"type": "COMMERCIAL",
		"status": "COMPLETE",
		"year": 2019
	},
	{
		"title": "PISTACHE (P2)",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2019
	},
	{
		"title": "PISTACHE (P1)",
		"type": "COMMERCIAL",
		"status": "COMPLETE",
		"year": 2015
	},
	{
		"title": "MIDAS",
		"type": "COMMERCIAL",
		"status": "COMPLETE",
		"year": 2015
	},
	{
		"title": "HOTEL OREMA",
		"type": "RÉSIDENTIEL",
		"status": "WIP",
		"year": 2021
	},
	{
		"title": "VILLA P.",
		"type": "RÉSIDENTIEL",
		"status": "WIP",
		"year": 2021
	},
	{
		"title": "D&G",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2021
	},
	{
		"title": "LABOUBOU",
		"type": "RÉSIDENTIEL",
		"status": "WIP",
		"year": 2021
	},
	{
		"title": "BOURBONNIÈRE",
		"type": "MULTI-RÉSIDENTIEL",
		"status": "WIP",
		"year": 2021
	},
	{
		"title": "ST-DOMINIQUE",
		"type": "AFFAIRE",
		"status": "WIP",
		"year": 2020
	},
	{
		"title": "1170BL9",
		"type": "AFFAIRE",
		"status": "WIP",
		"year": 2020
	},
	{
		"title": "MODULOR",
		"type": "AFFAIRE",
		"status": "WIP",
		"year": 2020
	},
	{
		"title": "SERVITECH",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2019
	},
	{
		"title": "222GM",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2019
	},
	{
		"title": "PC2",
		"type": "AFFAIRE",
		"status": "COMPLETE",
		"year": 2015
	},
	{
		"title": "BLN",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2015
	},
	{
		"title": "BLT",
		"type": "AFFAIRE",
		"status": "COMPLETE",
		"year": 2020
	},
	{
		"title": "979DB",
		"type": "RÉSIDENTIEL",
		"status": "RIP",
		"year": 2019
	},
	{
		"title": "300ML",
		"type": "AFFAIRE",
		"status": "COMPLETE",
		"year": 2019
	},
	{
		"title": "1165 HALL",
		"type": "AFFAIRE",
		"status": "COMPLETE",
		"year": 2015
	},
	{
		"title": "875 CHAREST",
		"type": "RÉSIDENTIEL",
		"status": "COMPLETE",
		"year": 2015
	},
	{
		"title": "LDC",
		"type": "AFFAIRE",
		"status": "WIP",
		"year": 2021
	}
] as const;

type IndexPreview = {
	src: string;
	width: number;
	height: number;
	offsetX: number;
	offsetY: number;
	lineOffset: number;
	nodeId: string;
};

const portraitPreview: IndexPreview = {
	src: '/assets/index-preview-portrait.png', width: 470, height: 627,
	offsetX: -52, offsetY: 0, lineOffset: .9, nodeId: '3726:2486'
};
const indexPreviews: Record<string, IndexPreview> = {
	BLT: portraitPreview,
	'979DB': {
		src: '/assets/index-preview-landscape.png', width: 626.666667, height: 470,
		offsetX: -51.666667, offsetY: -.5, lineOffset: 1.05, nodeId: '3726:2487'
	},
	'300ML': {
		src: '/assets/index-preview-plan.png', width: 440, height: 457,
		offsetX: -52, offsetY: -4, lineOffset: 1.05, nodeId: '3726:2488'
	},
	'1165 HALL': {
		src: '/assets/index-preview-tall-portrait.png', width: 415, height: 614,
		offsetX: -51.5, offsetY: -.5, lineOffset: 1.05, nodeId: '3726:2490'
	}
};

export const indexProjects = records.map((record, index) => {
	const gallery = projects[index % projects.length];
	const name = record.title.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
		.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
	return {
		...gallery,
		...record,
		slug: `index-${name}-${index + 1}`,
		gallerySlug: gallery.slug,
		preview: indexPreviews[record.title] ?? { ...portraitPreview, src: gallery.image },
		start: record.year,
		end: record.year
	};
});

