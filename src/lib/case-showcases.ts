// Framed showcases of real screens for a case's highlights, keyed by case
// slug, then by highlight title as it appears in Dato. Bespoke per case, like
// HERO_ART, because the composition is art direction rather than content.
import type { Showcase } from "@/lib/outcome-case";

export const CASE_SHOWCASES: Record<string, Record<string, Showcase[]>> = {
  elsewhere: {
    "Design all the way to code": [
      {
        "kind": "phones",
        "label": "Sourcewhere · Discover",
        "bg": "#e6e0d6",
        "fg": "#2b2722",
        "screens": [
          {
            "url": "/images/cases/elsewhere-v1/showcase/sw-available.png",
            "alt": "Sourcewhere Available now grid of luxury pieces",
            "width": 428,
            "height": 926
          },
          {
            "url": "/images/cases/elsewhere-v1/showcase/sw-discover.png",
            "alt": "Sourcewhere home: reimagining the way you find",
            "width": 428,
            "height": 926
          },
          {
            "url": "/images/cases/elsewhere-v1/showcase/sw-secure.png",
            "alt": "Sourcewhere personal shopper confirming a pair of Chanel loafers",
            "width": 428,
            "height": 926
          }
        ],
        "wide": true
      },
      {
        "kind": "browser",
        "label": "TechSoup · Explore",
        "bg": "#d6e9f2",
        "fg": "#0b3b52",
        "screen": {
          "url": "/images/cases/elsewhere-v1/showcase/ts-explore.png",
          "alt": "TechSoup explore page: welcome to the place where civil society shares resources",
          "width": 1206,
          "height": 540
        },
        "float": {
          "url": "/images/cases/elsewhere-v1/showcase/ts-poll.png",
          "alt": "TechSoup community poll: help us build the next offer",
          "width": 1076,
          "height": 436
        }
      },
      {
        "kind": "browser",
        "label": "Foundgood · Initiative overview",
        "bg": "#4f5fe8",
        "screen": {
          "url": "/images/cases/elsewhere-v1/showcase/fg-overview.png",
          "alt": "Foundgood initiative overview for rural water security in Ethiopia",
          "width": 1290,
          "height": 930
        }
      },
      {
        "kind": "phones",
        "label": "Sourcewhere · Request",
        "bg": "#2a2420",
        "fg": "#efe8de",
        "screens": [
          {
            "url": "/images/cases/elsewhere-v1/showcase/sw-item.png",
            "alt": "Sourcewhere item details for a Céline tote",
            "width": 428,
            "height": 926
          },
          {
            "url": "/images/cases/elsewhere-v1/showcase/sw-request.png",
            "alt": "Sourcewhere create a request grid",
            "width": 428,
            "height": 926
          }
        ]
      },
      {
        "kind": "browser",
        "label": "TechSoup · Community",
        "bg": "#ffd23f",
        "fg": "#3b2f00",
        "screen": {
          "url": "/images/cases/elsewhere-v1/showcase/ts-community-page.png",
          "alt": "TechSoup communities page with illustrated hero and community cards",
          "width": 1152,
          "height": 840
        }
      }
    ],
  },
  plocka: {
    "Three layers of “where you are”": [
      {
        "kind": "phones",
        "label": "Plocka setup",
        "wide": true,
        "bg": "#D9D3FD",
        "screens": [
          {
            "url": "/images/cases/plocka-v2/screens/setup-soil.webp",
            "alt": "Where's the exact spot: Vaasa, clay loam, acidic, pH 5.3",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/setup-plan.webp",
            "alt": "What's going where: each crop given a bed, with the reason",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/plan-bed.webp",
            "alt": "The greenhouse up close: its soil, its sun, what grew there before and what's in it now",
            "width": 900,
            "height": 1948
          }
        ]
      }
    ],
    "Grow: everything at a glance": [
      {
        "kind": "phones",
        "label": "Plocka Grow",
        "wide": true,
        "bg": "#F7EBE8",
        "screens": [
          {
            "url": "/images/cases/plocka-v2/screens/grow-quiet.webp",
            "alt": "A quiet week: take it easy, and what's coming up next",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/grow.webp",
            "alt": "A busy June week: sort out your sowing, 12 jobs, 4 overdue",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/grow-frost.webp",
            "alt": "A frost warning above the week: cover anything tender",
            "width": 900,
            "height": 1948
          }
        ]
      },
      {
        "kind": "browser",
        "label": "Plocka Grow on desktop",
        "wide": true,
        "bg": "#574AE2",
        "screen": {
          "url": "/images/cases/plocka-v2/screens/desk-grow.webp",
          "alt": "Grow on a desktop: the garden stays put on the left, the week scrolls beside it",
          "width": 2000,
          "height": 1250
        }
      }
    ],
    "Tasks you can actually follow": [
      {
        "kind": "phones",
        "label": "Plocka tasks",
        "wide": true,
        "bg": "#E9D8F9",
        "screens": [
          {
            "url": "/images/cases/plocka-v2/screens/grow-stacks.webp",
            "alt": "This week on Grow: stacks of jobs that make sense together",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/task-open.webp",
            "alt": "Sow carrots, opened: when, how long, the tools and the first step",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/tasks.webp",
            "alt": "Tasks: the sowing stack opened out, with a card for each job",
            "width": 900,
            "height": 1948
          }
        ]
      }
    ],
    "Plan: a year that keeps going": [
      {
        "kind": "browser",
        "label": "Plocka Plan on desktop",
        "wide": true,
        "bg": "#D9D3FD",
        "screen": {
          "url": "/images/cases/plocka-v2/screens/desk-plan.webp",
          "alt": "Plan on a desktop: every crop from planting to harvest, with planning for 2028 waiting in the autumn",
          "width": 2000,
          "height": 1250
        }
      },
      {
        "kind": "phones",
        "label": "Plocka Plan",
        "wide": true,
        "bg": "#574AE2",
        "screens": [
          {
            "url": "/images/cases/plocka-v2/screens/plan.webp",
            "alt": "Plan on a phone: June, with today marked down every bed",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/plan-month.webp",
            "alt": "June's six jobs, from training cucumbers to picking peas",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/setup-crops.webp",
            "alt": "Choosing crops: good picks for your climate and your soil",
            "width": 900,
            "height": 1948
          }
        ]
      }
    ],
    "A design system that runs the real app": [
      {
        "kind": "browser",
        "label": "Plocka design system: colour",
        "bg": "#574AE2",
        "screen": {
          "url": "/images/cases/plocka-v2/screens/ds-colour.webp",
          "alt": "The colour page: every role with its light and dark value",
          "width": 2000,
          "height": 1344
        }
      },
      {
        "kind": "browser",
        "label": "Plocka design system: imagery",
        "bg": "#E9D8F9",
        "screen": {
          "url": "/images/cases/plocka-v2/screens/ds-imagery.webp",
          "alt": "The imagery page: one picture for each crop",
          "width": 2000,
          "height": 1344
        }
      },
      {
        "kind": "phones",
        "label": "Plocka dark theme",
        "wide": true,
        "bg": "#2C183B",
        "screens": [
          {
            "url": "/images/cases/plocka-v2/screens/dark-task.webp",
            "alt": "Dark theme: a task opened",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/dark-grow.webp",
            "alt": "Dark theme: a frosty night on Grow",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/dark-plan.webp",
            "alt": "Dark theme: Plan",
            "width": 900,
            "height": 1948
          }
        ]
      }
    ],
    "Debug tools for a designer": [
      {
        "kind": "browser",
        "label": "Plocka journey map",
        "wide": true,
        "bg": "#574AE2",
        "screen": {
          "url": "/images/cases/plocka-v2/screens/debug-journey.webp",
          "alt": "The journey map: the real screens on one canvas, joined by what leads to what",
          "width": 2400,
          "height": 1500
        }
      },
      {
        "kind": "browser",
        "label": "Plocka drawing workbench",
        "bg": "#D9D3FD",
        "screen": {
          "url": "/images/cases/plocka-v2/screens/debug-scene.webp",
          "alt": "The drawing workbench: a garden with every kind of bed, and controls for its view, presets and size",
          "width": 2000,
          "height": 1344
        }
      },
      {
        "kind": "browser",
        "label": "Plocka how-to review",
        "bg": "#E9D8F9",
        "screen": {
          "url": "/images/cases/plocka-v2/screens/debug-steps.webp",
          "alt": "The how-to review: four step pictures for sprouting seed potatoes, with Good and Redo under each one",
          "width": 2000,
          "height": 1344
        }
      },
      {
        "kind": "phones",
        "label": "Plocka debug tools on a phone",
        "wide": true,
        "bg": "#F7EBE8",
        "screens": [
          {
            "url": "/images/cases/plocka-v2/screens/debug-checkins.webp",
            "alt": "Every check-in: tomato flowers, tomato fruit and potato shoots, with when each is due",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/debug-menu.webp",
            "alt": "The debug menu on Grow: weather, light, the week and warnings, all switchable",
            "width": 900,
            "height": 1948
          },
          {
            "url": "/images/cases/plocka-v2/screens/debug-growth.webp",
            "alt": "Tomatoes in eleven real summers: when they flowered, swelled and ripened each year",
            "width": 900,
            "height": 1948
          }
        ]
      }
    ]
  },
};
