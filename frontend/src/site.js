export const site = {
  "nav": [
    {
      "label": "Services",
      "href": "#services"
    },
    {
      "label": "Work",
      "href": "#work"
    },
    {
      "label": "Process",
      "href": "#process"
    },
    {
      "label": "Studio",
      "href": "#studio"
    },
    {
      "label": "Contact",
      "href": "#contact"
    }
  ],
  "work": {
    "filters": [
      "All",
      "Operations",
      "Commerce",
      "Automation"
    ],
    "items": [
      {
        "slug": "freight-desk",
        "name": "Freight Desk",
        "year": "2024",
        "type": "Operations platform",
        "category": "Operations",
        "image": "/images/freight-desk.png",
        "stack": [
          "React",
          "Node.js",
          "PostgreSQL"
        ],
        "summary": "A dispatch and tracking system for a regional freight forwarder, replacing forty spreadsheets.",
        "client": "Regional freight forwarder, 90 staff",
        "duration": "9 weeks",
        "problem": "Dispatch ran on forty shared spreadsheets across three offices. Nobody could say where a container was without phoning the depot, and customers were told the wrong dates often enough that the sales team stopped quoting them.",
        "approach": "We built one screen per shipment: carrier events pulled in on a schedule, a single timeline, and rules that flag a late leg before the customer notices. The spreadsheets were imported once, then retired.",
        "result": "Dispatch admin dropped by roughly 70%. The same team now handles 2.4 times the shipment volume, and the sales team quotes dates from the system instead of the phone.",
        "metrics": [
          {
            "value": "70%",
            "label": "less dispatch admin"
          },
          {
            "value": "2.4×",
            "label": "shipment volume"
          },
          {
            "value": "9 weeks",
            "label": "to launch"
          }
        ]
      },
      {
        "slug": "halden-supply",
        "name": "Halden Supply",
        "year": "2024",
        "type": "B2B storefront",
        "category": "Commerce",
        "image": "/images/halden-supply.png",
        "stack": [
          "Next.js",
          "Stripe",
          "PostgreSQL"
        ],
        "summary": "A trade storefront with account pricing and live stock, built for a wholesaler moving off PDF catalogues.",
        "client": "Wholesale supplier, 4,000 trade accounts",
        "duration": "11 weeks",
        "problem": "The catalogue was a PDF updated monthly. Trade customers emailed for pricing and waited a day for a reply, while the sales team rebuilt the same quotes by hand.",
        "approach": "A headless storefront with pricing per account, stock read straight from their ERP every few minutes, and checkout that supports card payment or thirty-day terms.",
        "result": "Most trade orders now arrive through the storefront. Average order value is up 22%, and quotes that took a day are generated in seconds.",
        "metrics": [
          {
            "value": "+22%",
            "label": "average order value"
          },
          {
            "value": "11 weeks",
            "label": "to launch"
          },
          {
            "value": "0",
            "label": "manual invoices"
          }
        ]
      },
      {
        "slug": "northline-field",
        "name": "Northline Field",
        "year": "2023",
        "type": "Field operations app",
        "category": "Operations",
        "image": "/images/northline-field.png",
        "stack": [
          "React",
          "TypeScript",
          "AWS"
        ],
        "summary": "An offline-first job app for 120 field engineers, with stock and billing on the same record.",
        "client": "Facilities contractor, 120 engineers",
        "duration": "14 weeks",
        "problem": "Engineers carried a job app, a stock sheet and email. The office never knew what had actually been done on site, so invoicing waited on phone calls and photographs.",
        "approach": "One console that works without signal: job capture, parts used and billable time on the same record, syncing when the van reaches a network. Photos attach to the job, not to a message thread.",
        "result": "Job-to-invoice time fell from six days to under one. Stock discrepancies dropped by 84% in the first quarter, and the office stopped chasing paperwork.",
        "metrics": [
          {
            "value": "6d → 1d",
            "label": "to invoice"
          },
          {
            "value": "-84%",
            "label": "stock errors"
          },
          {
            "value": "120",
            "label": "daily users"
          }
        ]
      },
      {
        "slug": "ledger-loop",
        "name": "Ledger Loop",
        "year": "2025",
        "type": "Billing automation",
        "category": "Automation",
        "image": "/images/ledger-loop.png",
        "stack": [
          "Python",
          "FastAPI",
          "Redis"
        ],
        "summary": "Recurring invoicing, payment matching and dunning for a subscription business, on autopilot.",
        "client": "Subscription software company",
        "duration": "7 weeks",
        "problem": "Invoices went out from one tool and payments arrived in another. Reconciliation took four days at month end, and failed cards sat unnoticed until the customer cancelled.",
        "approach": "A billing service that owns the invoice lifecycle: scheduled runs, automatic payment matching, a retry schedule for failed cards, and a month-end report the finance lead can read without asking us anything.",
        "result": "Month-end close went from four days to under an hour. Involuntary churn dropped by a third within two billing cycles.",
        "metrics": [
          {
            "value": "4d → 1h",
            "label": "month end close"
          },
          {
            "value": "-33%",
            "label": "involuntary churn"
          },
          {
            "value": "7 weeks",
            "label": "to launch"
          }
        ]
      },
      {
        "slug": "sixpenny-market",
        "name": "Sixpenny Market",
        "year": "2025",
        "type": "Marketplace",
        "category": "Commerce",
        "image": "/images/sixpenny-market.png",
        "stack": [
          "Next.js",
          "Node.js",
          "Shopify"
        ],
        "summary": "A three-store marketplace with one checkout and routing across three warehouses.",
        "client": "Independent retail group",
        "duration": "12 weeks",
        "problem": "Three regional stores ran three catalogues. The fulfilment team guessed which warehouse held what, and overselling was a weekly event.",
        "approach": "One catalogue with per-region pricing, and routing rules that send each order to the warehouse closest to the buyer. Store staff manage their own stock without touching the others.",
        "result": "Delivery times fell by two days on average. Overselling stopped in the first month, and the group opened a fourth store on the same system without new development.",
        "metrics": [
          {
            "value": "-2 days",
            "label": "delivery time"
          },
          {
            "value": "3",
            "label": "stores unified"
          },
          {
            "value": "0",
            "label": "oversells"
          }
        ]
      }
    ]
  },
  "testimonials": {
    "items": [
      {
        "quote": "They spent the first week asking questions instead of writing code, and the estimate still held. The dispatch board replaced four years of spreadsheets in nine weeks.",
        "name": "[Client name]",
        "role": "Operations director · Freight Desk"
      },
      {
        "quote": "Our trade customers stopped emailing for prices. Everything they need is on the storefront, and our sales team finally sells instead of retyping quotes.",
        "name": "[Client name]",
        "role": "Commercial manager · Halden Supply"
      },
      {
        "quote": "Month end used to take four days of reconciliation. Now it is an hour, and nobody has to chase a failed card again.",
        "name": "[Client name]",
        "role": "Finance lead · Ledger Loop"
      }
    ]
  },
  "contact": {
    "projectTypes": [
      "Custom software",
      "Business automation",
      "E-commerce platform",
      "Integrations and APIs",
      "Something else"
    ],
    "budgets": [
      "Under $5,000",
      "$5,000 – $15,000",
      "$15,000 – $40,000",
      "$40,000+",
      "Not sure yet"
    ]
  }
};
