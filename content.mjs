export const services = [
  {
    key: "medical-storage", title: "Medical storage", image: "medical.jpg", alt: "Illustrative warehouse aisle with medical supplies",
    summary: "Plan storage for healthcare inventory around handling, traceability and environmental requirements.",
    intro: "Define the storage conditions, documentation and stock rotation your medical inventory needs before it arrives.",
    points: [
      ["Product requirements", "Identify product classifications, suitable temperature ranges and any segregation needs."],
      ["Traceability", "Specify which batch, lot and expiry records need to follow the inventory from receipt through dispatch."],
      ["Receiving and release", "Outline inspection, quarantine and release steps before stock enters regular circulation."]
    ]
  },
  {
    key: "food-storage", title: "Food storage", image: "food.jpg", alt: "Illustrative warehouse with packaged food inventory",
    summary: "Match food and beverage inventory to ambient, chilled or frozen storage requirements.",
    intro: "Plan around product shelf life, storage conditions and the rhythm of replenishment and dispatch.",
    points: [
      ["Storage conditions", "Group inventory by temperature range, handling needs and packaging requirements."],
      ["Stock rotation", "Identify stock that should follow first-in, first-out or first-expiry, first-out rotation."],
      ["Receiving and dispatch", "Set acceptance criteria and prepare inbound and outbound schedules around product requirements."]
    ]
  },
  {
    key: "cosmetics-storage", title: "Cosmetics storage", image: "cosmetics.jpg", alt: "Illustrative cosmetics storage facility",
    summary: "Plan storage and handling for beauty, personal care and retail products.",
    intro: "Account for packaging sensitivity, batch visibility and order preparation when planning storage for beauty and personal care products.",
    points: [
      ["Environmental needs", "List products that need protection from heat, light or humidity."],
      ["Batch visibility", "Set requirements for capturing SKU, batch and expiry information."],
      ["Retail readiness", "Describe any labelling, packaging and preparation needed before outbound orders."]
    ]
  },
  {
    key: "cold-storage", title: "Cold storage", image: "cold.jpg", alt: "Illustrative temperature-controlled warehouse aisle",
    summary: "Define chilled and frozen storage needs for temperature-sensitive inventory.",
    intro: "Specify the required temperature ranges and handling checkpoints from inbound transport through storage and dispatch.",
    points: [
      ["Temperature bands", "Identify target ranges and acceptable tolerances for each product category."],
      ["Handover requirements", "Document the checks required when temperature-sensitive goods are received or transferred."],
      ["Exception handling", "Define escalation and reporting requirements for temperature excursions and stock holds."]
    ]
  }
];

export const process = [
  ["Share your requirements", "Start with what you store, where it needs to go and when you need space."],
  ["Review the storage plan", "Confirm storage conditions, handling needs and expected inventory volume."],
  ["Prepare for inbound", "Agree on receiving, stock reporting and dispatch requirements before the first delivery."]
];

export const questions = [
  ["What information should I include in a quote request?", "Include your product type, preferred city, approximate pallet count, required temperature range and target start date."],
  ["Can I plan for more than one storage condition?", "Yes. Add each storage condition and the expected volume for that group to your brief so each requirement can be reviewed."],
  ["How should I describe distribution requirements?", "List your delivery destinations, estimated order frequency and handling requirements for outbound shipments."]
];
