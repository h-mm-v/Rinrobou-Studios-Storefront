INSERT INTO Product (
    Product_Name,
    Category,
    Price,
    Waitlist_Active,
    Waitlist_Count
)
VALUES
(
	'Half Chibi Style',
    'Illustrations',
    65.00,
    FALSE,
    0
),
(
    'Anime Style',
    'Illustrations',
    55.00,
    TRUE,
    3
),
(
    'Anime Style Skeb',
    'Illustrations',
    65.00,
    FALSE,
    0
);

INSERT INTO ProductImage
    (Product_ID, Image_Path, Display_Order)
VALUES
    (1, '/src/assets/halfchibi 1.png', 1),
    (1, '/src/assets/halfchibi 2.png', 2),
    (1, '/src/assets/halfchibi 3.png', 3),
    (2, '/src/assets/anime 1.png', 1),
    (2, '/src/assets/anime 2.png', 2),
    (2, '/src/assets/anime 3.png', 3),
    (2, '/src/assets/anime 4.png', 4),
    (2, '/src/assets/drawingtype.png', 5),
    (3, '/src/assets/DNDAnimeStyleSkeb.png', 1),
    (3, '/src/assets/DNDAnimeStyleSkeb2.png', 2),
    (3, '/src/assets/LeagueOfLegendsFanart.png', 3),
    (3, '/src/assets/anime-category.png', 4),
    (3, '/src/assets/skeb-category.png', 5),
    (3, '/src/assets/Forgot-password-page-background.png', 6),
    (3, '/src/assets/drawingtype.png', 7
);

INSERT INTO ProductDetail
    (Product_ID, Detail_Text, Display_Order)
VALUES
(
    1,
    'Fully rendered, full body PNG',
    1
),
(
    1,
    'At this time, this type of commission accepts a max of 3-4 characters. Please let us know if you would like all characters together on the same canvas or separate.',
    2
),
(
    1,
    'Pricing is buy one half chibi, get one half chibi 50% off. Simple colored background and transparent background included.',
    3
),
(
    1,
    'Any complex details will be simplified to fit the half chibi art style.',
    4
),
(
    1,
    'Small props and simplified animals/mascots are okay to ask for with no added cost.',
    5
),
(
    2,
    'Fully rendered PNG',
    1
),
(
    2,
    'At this time, this type of commission accepts a max of 3-4 characters. Please let us know if you would like all characters together on the same canvas or separate.',
    2
),
(
    2,
    'Simple colored background and transparent background included.',
    3
),
(
    2,
    'Any complex details will be simplified to fit the art style.',
    4
),
(
    2,
    'Small props and simplified animals/mascots are okay to ask for with no added cost.',
    5
),
(
    3,
    'Messy lines and rendered sketch PNG',
    1
),
(
    3,
    '$65 bust up, $75 half body, $85 full body',
    2
),
(
    3,
    'Additional $20 for cleaner lines and coloring',
    3
),
(
    3,
    'At this time, this type of commission accepts a max of 3-4 characters. Please let us know if you would like all characters together on the same canvas or separate.',
    4
),
(
    3,
    'Pricing is buy one character, get one character 50% off.',
    5
),
(
    3,
    'Simple colored background included.',
    6
),
(
    3,
    'Any complex details will be simplified to fit the art style.',
    7
),
(
    3,
    'Small props and simplified animals/mascots are okay to ask for with no added cost.',
    8
),
(
    3,
    'We get full creative freedom to bring your idea to life in our own way!',
    9
);

INSERT INTO ProductReview
	(Product_ID, Reviewer_Name, Review_Rating, Review_Text, Review_Date, Review_ImagePath)
VALUES
(
    1,
    'Customer1',
    5.0,
    'suuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuupppppppppppppppppppppppppppppppppppppppppppppppeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeerrrrrrrrrrrrrrrrrrrr long review',
    '2026-10-11 12:25:00',
    '/src/assets/chibi-category.png'
),
(
    1,
    'Customer2',
    4.8,
    'beautiful',
    '2026-04-23 11:10:00',
    NULL
),
(
    1,
    'Customer3',
    4.4,
    'pretty',
    '2025-10-05 14:15:00',
    'src/assets/half-chibi-category.png'
),
(
    2,
    'Customer1',
    4.0,
    'cozy',
    '2025-08-12 10:30:00',
    '/src/assets/MVFullBody2.png'
),
(
    2,
    'Customer2',
    4.7,
    'delicious',
    '2026-02-07 16:20:00',
    '/src/assets/promo-art.png'
),
(
    2,
    'Customer3',
    5.0,
    'amazing',
    '2026-11-25 17:40:00',
    NULL
),
(
    2,
    'Customer4',
    4.9,
    'cute',
    '2026-08-29 15:50:00',
    '/src/assets/MVFullBody.png'
),
(
    3,
    'Customer1',
    5.0,
    'perfect',
    '2026-04-23 11:10:00',
    '/src/assets/LeagueOfLegendsFanart.png'
),
(
    3,
    'Customer2',
    4.5,
    'great',
    '2025-12-18 09:45:00',
    '/src/assets/hero-background.png'
);