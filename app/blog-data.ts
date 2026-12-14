import type { Metadata } from "next";
export type BlogSection={heading:string;paragraphs:string[]};
export type BlogArticle={slug:string;title:string;category:string;excerpt:string;readTime:string;service:string;tags:string[];sections:BlogSection[]};
export const blogArticles:BlogArticle[]=[
  {
    "slug": "how-often-should-you-clean-carpet",
    "title": "How Often Should You Have Your Carpet Professionally Cleaned?",
    "category": "Carpet Cleaning",
    "excerpt": "A practical guide to cleaning frequency, household traffic, pets, and the signs your carpet needs attention.",
    "readTime": "5 min read",
    "service": "carpet-cleaning",
    "tags": [
      "Carpet Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Frequency",
        "paragraphs": [
          "A carpet in a quiet guest room faces different conditions from a busy family room or hallway. Household size, pets, shoes worn indoors, outdoor activity, and carpet fiber all influence how quickly soil becomes noticeable. There is no single calendar interval that suits every home.",
          "High-traffic areas may need attention sooner than rooms used occasionally. Watch for dullness, dark traffic lanes, recurring spots, or odors that remain after routine vacuuming. These signs are reasons to assess the carpet, not proof that every mark can be removed."
        ]
      },
      {
        "heading": "Vacuum regularly with equipment suitable for the carpet, use entry mats, and blot fresh spills rather than rubbing them. Follow the manufacturer's care instructions and avoid over-wetting the pile. Routine maintenance helps reduce dry soil, while periodic professional cleaning may address buildup that vacuuming cannot remove.",
        "paragraphs": [
          "When discussing a service, share the carpet type if known, the rooms affected, pets in the home, and any previous spot treatments. Explore [carpet cleaning](/services/carpet-cleaning) to understand the available service options.",
          null
        ]
      }
    ]
  },
  {
    "slug": "carpet-still-dirty-after-vacuuming",
    "title": "Why Does Carpet Still Look Dirty After Vacuuming?",
    "category": "Carpet Cleaning",
    "excerpt": "Learn why dull carpet, traffic lanes, stains, and permanent wear can look similar—and what to do next.",
    "readTime": "5 min read",
    "service": "carpet-cleaning",
    "tags": [
      "Carpet Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Soil or wear?",
        "paragraphs": [
          "Vacuuming removes loose dry debris, but it may not remove oily residue, sticky spills, or fine particles held deeper in the pile. A carpet can therefore look dull even when it is vacuumed regularly. Vacuum performance, carpet construction, soil type, and foot traffic all affect the result.",
          "Dark traffic lanes may reflect accumulated soil, but they can also involve pile distortion or fiber abrasion. A spot may be a stain, residue from an earlier cleaner, or a change in dye. These conditions need different responses, so stronger chemicals are not automatically the answer."
        ]
      },
      {
        "heading": "Use slow, overlapping vacuum passes in busy areas and keep entry mats clean. Avoid repeatedly soaking a stubborn spot or combining household cleaners. Record what caused the mark and which products have already been used.",
        "paragraphs": [
          "For widespread dullness or persistent spots, discuss the material and cleaning history with a professional. The [carpet cleaning service](/services/carpet-cleaning) page explains the service category; an assessment can help distinguish soil from wear.",
          null
        ]
      }
    ]
  },
  {
    "slug": "blot-carpet-spill-without-spreading",
    "title": "How to Blot a Carpet Spill Without Spreading the Stain",
    "category": "Carpet Cleaning",
    "excerpt": "A careful first response for fresh spills, plus common mistakes that can push stains deeper into carpet fibers.",
    "readTime": "5 min read",
    "service": "carpet-cleaning",
    "tags": [
      "Carpet Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Respond to the spill",
        "paragraphs": [
          "Remove solid material gently without grinding it into the pile. For liquids, press a clean, absorbent white cloth onto the area to transfer moisture. Work from the outside edge toward the center to reduce the chance of spreading. The right response depends on the spill and carpet material.",
          "Water-based drinks, oils, dyes, and pet accidents are not interchangeable. If you know what caused the mark, keep that information. The stain's age, carpet fiber, and any previous treatment can influence which cleaning approach is suitable."
        ]
      },
      {
        "heading": "Rubbing can distort fibers and enlarge the affected area. Too much water can carry a spill deeper into the pile or backing. Avoid mixing chemicals, applying heat without manufacturer guidance, or using a product simply because it is labelled universal.",
        "paragraphs": [
          "If a mark contains dye or oil, has an unknown source, or has already been treated several times, ask for advice before trying another product. See [carpet spot and stain treatment](/services/carpet-cleaning/carpet-spot-and-stain-treatment) or [carpet cleaning](/services/carpet-cleaning).",
          null
        ]
      }
    ]
  },
  {
    "slug": "pet-accidents-carpet-guide",
    "title": "Pet Accidents on Carpet: What Homeowners Should Know",
    "category": "Carpet Cleaning",
    "excerpt": "What affects pet stain and odor treatment, why repeat accidents need attention, and how to protect carpet fibers.",
    "readTime": "5 min read",
    "service": "carpet-cleaning",
    "tags": [
      "Carpet Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Why odors can return",
        "paragraphs": [
          "A pet accident can affect more than the visible carpet pile. Depending on the amount of liquid and carpet construction, moisture may reach the backing or underlying layers. Surface wiping can improve appearance while residue or odor remains below, which may become noticeable again after drying.",
          "The type of carpet, age of the accident, amount of contamination, and products used previously all influence treatment. Repeated accidents in the same location may indicate that the area needs a more complete assessment."
        ]
      },
      {
        "heading": "Blot fresh moisture rather than rubbing. Avoid saturating the carpet, mixing cleaners, or using fragrance to cover an odor. If a cleaner has already been applied, record its name and when it was used. No treatment can guarantee complete removal in every case.",
        "paragraphs": [
          "Describe whether the accident is recent or recurring, how large the area is, and whether odor remains after drying. Review [pet stain and odor treatment](/services/carpet-cleaning/pet-stain-and-odor-treatment) and the main [carpet cleaning service](/services/carpet-cleaning).",
          null
        ]
      }
    ]
  },
  {
    "slug": "office-carpet-maintenance-guide",
    "title": "Office Carpet Maintenance: A Practical Guide for Busy Workplaces",
    "category": "Commercial Cleaning",
    "excerpt": "Build a maintenance plan around entrances, walkways, meeting rooms, and business operating hours.",
    "readTime": "5 min read",
    "service": "carpet-cleaning",
    "tags": [
      "Commercial Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Map high-traffic areas",
        "paragraphs": [
          "Office carpet does not wear evenly. Entrances, reception desks, corridors, break areas, and meeting rooms often experience more foot traffic and spills than private offices. Map these zones and note where visible soil or traffic-lane shading appears first.",
          "A maintenance plan should consider occupancy, visitor volume, flooring type, cleaning access, and operating hours. High-use areas may need more frequent routine attention than rooms used occasionally."
        ]
      },
      {
        "heading": "Regular vacuuming and suitable entrance mats help limit dry soil. Prompt attention to spills can reduce the chance of marks becoming harder to address. Periodic professional cleaning may be appropriate, but the method and timing should suit the carpet material and workplace requirements.",
        "paragraphs": [
          "Identify furniture constraints, access procedures, preferred service windows, and drying expectations. Explore [commercial carpet cleaning](/services/carpet-cleaning/commercial-carpet-cleaning) and the wider [carpet cleaning service](/services/carpet-cleaning).",
          null
        ]
      }
    ]
  },
  {
    "slug": "fabric-sofa-care-between-cleans",
    "title": "How to Care for a Fabric Sofa Between Professional Cleanings",
    "category": "Upholstery Cleaning",
    "excerpt": "Simple upholstery maintenance habits for dust, everyday contact, removable cushions, and accidental spills.",
    "readTime": "5 min read",
    "service": "upholstery-cleaning",
    "tags": [
      "Upholstery Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Start with the care label",
        "paragraphs": [
          "Sofas can be made from cotton, linen, polyester, microfiber, blends, or more delicate textiles. The care code and manufacturer guidance should shape any cleaning decision. A method suitable for one fabric may cause water marks, shrinkage, color change, or texture changes on another.",
          "Locate the label if possible and keep it available. If the sofa is vintage, has a special finish, or has no clear instructions, avoid experimenting with general-purpose cleaners. Ask for advice before applying moisture or chemicals."
        ]
      },
      {
        "heading": "Vacuum loose dust and crumbs with a suitable upholstery attachment. Pay attention to seams and creases. Rotate cushions only if the manufacturer allows it. For fresh spills, follow the fabric instructions and blot gently rather than rubbing.",
        "paragraphs": [
          "Visible soil, persistent odors, or stains that do not respond to approved routine care may warrant assessment. Learn about [upholstery cleaning](/services/upholstery-cleaning) and [sofa cleaning](/services/upholstery-cleaning/sofa-cleaning).",
          null
        ]
      }
    ]
  },
  {
    "slug": "upholstery-cleaning-codes-explained",
    "title": "Upholstery Cleaning Codes Explained: W, S, WS and X",
    "category": "Upholstery Cleaning",
    "excerpt": "Understand common upholstery care codes and why the manufacturer's instructions should guide your cleaning method.",
    "readTime": "5 min read",
    "service": "upholstery-cleaning",
    "tags": [
      "Upholstery Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "What the codes generally mean",
        "paragraphs": [
          "Some upholstery labels use codes to indicate permitted cleaning methods. W commonly indicates water-based cleaning products; S generally indicates solvent-based cleaning; WS or W/S indicates either may be allowed; and X typically means vacuuming or light brushing only, without water or solvent cleaners.",
          "These codes are general guidance, not permission to use any product or method. Formulations, fabric finishes, dyes, and construction vary. Always follow the specific manufacturer's instructions and product directions."
        ]
      },
      {
        "heading": "A fabric may react differently across seams, cushion panels, or areas exposed to sunlight. Color transfer, rings, shrinkage, and texture changes can occur if an unsuitable method is used. If the label is missing or unclear, do not guess.",
        "paragraphs": [
          "Share the care code before arranging service and explain which areas need attention. Explore [upholstery cleaning](/services/upholstery-cleaning), [chair cleaning](/services/upholstery-cleaning/armchair-and-chair-cleaning), or [sofa cleaning](/services/upholstery-cleaning/sofa-cleaning).",
          null
        ]
      }
    ]
  },
  {
    "slug": "sofa-cushion-cleaning-safely",
    "title": "How to Keep Sofa Cushions Fresh Without Damaging the Fabric",
    "category": "Upholstery Cleaning",
    "excerpt": "What to check before cleaning cushions, how to manage removable covers, and when to avoid DIY treatments.",
    "readTime": "5 min read",
    "service": "upholstery-cleaning",
    "tags": [
      "Upholstery Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Check removable covers first",
        "paragraphs": [
          "Not every cushion cover is designed to be removed or machine-washed. A zipper does not automatically mean a cover is washable. Check the manufacturer's label before separating covers, using a washing machine, or applying a spot cleaner. Cushion inserts may have different requirements from the outer fabric.",
          "Excess moisture can affect foam, batting, adhesives, and internal materials. If instructions are missing, avoid assuming a household laundry cycle is safe. A small test does not guarantee the entire item will respond identically."
        ]
      },
      {
        "heading": "Vacuum cushion surfaces and creases with an appropriate attachment. Rotate cushions only if the manufacturer permits it. Avoid harsh brushes, bleach, and untested mixtures. A product that appears to remove a mark may still affect color or leave residue.",
        "paragraphs": [
          "Persistent stains, odors, delicate fabrics, or unknown care codes are good reasons to ask before deeper cleaning. Explore [sofa cleaning](/services/upholstery-cleaning/sofa-cleaning) and [upholstery cleaning](/services/upholstery-cleaning).",
          null
        ]
      }
    ]
  },
  {
    "slug": "area-rug-fiber-types-explained",
    "title": "Area Rug Fibers Explained: Wool, Cotton and Synthetic Rugs",
    "category": "Area Rug Cleaning",
    "excerpt": "A straightforward comparison of common rug fibers and the care factors that influence cleaning decisions.",
    "readTime": "5 min read",
    "service": "area-rug-cleaning",
    "tags": [
      "Area Rug Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Natural fibers need considered care",
        "paragraphs": [
          "Wool rugs can be durable, but moisture, heat, agitation, and unsuitable chemicals may affect pile, dyes, or backing. Cotton rugs vary in weave and construction, and some may be more vulnerable to shrinkage or color movement. Fiber type is only one part of the assessment.",
          "Natural-fiber rugs should be considered alongside dye stability, age, weave, backing, fringe, and previous water exposure. These details can influence which methods are appropriate."
        ]
      },
      {
        "heading": "Synthetic rugs may use polypropylene, polyester, or nylon. Their requirements still vary by pile, backing, dye, and manufacturer instructions. Blended rugs combine characteristics of multiple fibers, making the care label especially useful.",
        "paragraphs": [
          "Share the rug's approximate size, fiber if known, backing, fringe condition, and the issue you want addressed. Explore [area rug cleaning](/services/area-rug-cleaning), [wool rug cleaning](/services/area-rug-cleaning/wool-rug-cleaning), and [synthetic rug cleaning](/services/area-rug-cleaning/synthetic-rug-cleaning).",
          null
        ]
      }
    ]
  },
  {
    "slug": "wool-rug-cleaning-mistakes",
    "title": "Wool Rug Cleaning: Common Mistakes to Avoid",
    "category": "Area Rug Cleaning",
    "excerpt": "Avoid over-wetting, aggressive scrubbing, unsuitable products, and other risks when caring for wool rugs.",
    "readTime": "5 min read",
    "service": "area-rug-cleaning",
    "tags": [
      "Area Rug Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Why wool needs careful handling",
        "paragraphs": [
          "Wool is a natural fiber with characteristics that differ from many synthetic materials. Its response to moisture, heat, agitation, and cleaning products depends on yarn, dyes, weave, backing, and prior treatment. A method that works on a synthetic rug may not be suitable for wool.",
          "The rug's age and construction matter too. Hand-knotted, hand-tufted, machine-made, and flat-weave rugs can have different vulnerabilities. Fringe and backing should be considered as part of the whole item."
        ]
      },
      {
        "heading": "Over-wetting can affect backing and contribute to prolonged drying. Scrubbing can distort fibers, while unsuitable chemicals can affect color or leave residues. Avoid mixing products or using strong household cleaners without confirming suitability.",
        "paragraphs": [
          "Share fiber details, dimensions, fringe condition, stains, odors, and previous treatments. Explore [wool rug cleaning](/services/area-rug-cleaning/wool-rug-cleaning) and [area rug cleaning](/services/area-rug-cleaning).",
          null
        ]
      }
    ]
  },
  {
    "slug": "persian-oriental-rug-care",
    "title": "Persian and Oriental Rug Care: What to Do Between Cleanings",
    "category": "Area Rug Cleaning",
    "excerpt": "Practical maintenance for decorative rugs, including vacuuming, rotation, spills, fringe, and material identification.",
    "readTime": "5 min read",
    "service": "area-rug-cleaning",
    "tags": [
      "Area Rug Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Understand the rug first",
        "paragraphs": [
          "Persian and Oriental rugs can differ in fiber, knotting, dyes, age, and construction. Some are wool, some silk or cotton, and many use blends. Style alone does not tell you which cleaning method is safe, so fiber and dye information should be considered first.",
          "Look for purchase records, care labels, or information from the seller. Note repairs, worn edges, loose fringe, fading, or color transfer. Older or valuable pieces may need specialist assessment before wet cleaning is considered."
        ]
      },
      {
        "heading": "Vacuum gently using a setting suitable for the pile and construction. Avoid aggressive beater-bar use on delicate rugs or fringe. Rotate the rug when appropriate to distribute sunlight and foot traffic. Blot fresh spills rather than scrubbing or soaking.",
        "paragraphs": [
          "Persistent soil, odors, stains, or signs of dye instability deserve careful review. Learn about [Oriental and Persian rug cleaning](/services/area-rug-cleaning/oriental-and-persian-rug-cleaning) and [area rug cleaning](/services/area-rug-cleaning).",
          null
        ]
      }
    ]
  },
  {
    "slug": "rug-pad-benefits-and-maintenance",
    "title": "Do You Need a Rug Pad? Benefits, Fit and Maintenance Tips",
    "category": "Area Rug Cleaning",
    "excerpt": "How a suitable rug pad can support everyday use, reduce movement, and help protect rugs and floor surfaces.",
    "readTime": "5 min read",
    "service": "area-rug-cleaning",
    "tags": [
      "Area Rug Cleaning",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Why a rug pad can help",
        "paragraphs": [
          "A suitable rug pad can help reduce unwanted movement, add cushioning, and limit direct friction between a rug and the floor. The right choice depends on rug construction, floor finish, room conditions, and manufacturer recommendations. Some pads are designed for hard surfaces, while others are intended for carpeted floors.",
          "A pad should fit the rug and be compatible with the floor finish. An unsuitable material can discolor, mark, or react with some surfaces, especially when exposed to heat or sunlight. Check product guidance before installation."
        ]
      },
      {
        "heading": "Choose a pad slightly smaller than the rug so it does not show around the edges, while still providing appropriate support. Follow sizing and placement instructions. Periodically lift the rug to check for trapped grit, moisture, or signs of transfer.",
        "paragraphs": [
          "A pad is one part of rug maintenance, not a substitute for cleaning or inspection. If your rug has stains, odors, or material concerns, review [area rug cleaning](/services/area-rug-cleaning) and share its fiber and backing.",
          null
        ]
      }
    ]
  },
  {
    "slug": "carpet-vs-area-rug-cleaning",
    "title": "Carpet vs. Area Rug Cleaning: Why the Approach Can Differ",
    "category": "Carpet & Rug Care",
    "excerpt": "Installed carpet and removable rugs have different fibers, backing, construction, and cleaning considerations.",
    "readTime": "5 min read",
    "service": "carpet-cleaning",
    "tags": [
      "Carpet & Rug Care",
      "Care guide"
    ],
    "sections": [
      {
        "heading": "Different construction, different considerations",
        "paragraphs": [
          "Installed carpet is generally fitted across a room and may use padding beneath it. Area rugs are movable and can have their own backing, fringe, edge finishing, and construction. These differences influence how moisture, soil, and cleaning methods interact with each surface.",
          "An area rug may be hand-knotted, tufted, woven, or machine-made. Installed carpet also varies by pile, fiber, and backing. The name of the material alone is not enough to select a method."
        ]
      },
      {
        "heading": "A product suitable for one carpet fiber may be unsuitable for a rug dye or backing. Fringe and natural fibers may need special care, while installed carpet requires attention to underlay and drying conditions. Follow manufacturer instructions and avoid untested products.",
        "paragraphs": [
          "For fitted flooring, explore [carpet cleaning](/services/carpet-cleaning). For removable rugs, review [area rug cleaning](/services/area-rug-cleaning). Sharing photographs and material details can help identify the right service.",
          null
        ]
      }
    ]
  }
];
export function getBlogArticle(slug:string){return blogArticles.find(article=>article.slug===slug);}
export function getRelatedArticles(article:BlogArticle,limit=3){return blogArticles.filter(item=>item.slug!==article.slug&&item.service===article.service).slice(0,limit);}
