/** Approved category-page copy for the eight storefront category pages. */

export type CategoryCopySection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  after?: string[];
};

export type CategoryBatch1Page = {
  slug:
    | "whole-spices"
    | "ground-spices"
    | "indian-masalas"
    | "herbs"
    | "seeds"
    | "indian-chillies"
    | "premium-spices"
    | "bulk-spices";
  title: string;
  description: string;
  h1: string;
  paragraphs: string[];
  sections?: CategoryCopySection[];
  faqs: { q: string; a: string }[];
};

export const categoryBatch1Pages: Record<string, CategoryBatch1Page> = {
  "whole-spices": {
    slug: "whole-spices",
    title: "Bulk Whole Spices Order, Worldwide & USA | SpicyCenter",
    description:
      "Bulk whole spices order from India with delivery worldwide and to the USA: cardamom, black pepper, star anise and more. 100 gm to 1 metric ton.",
    h1: "Whole Indian Spices in Bulk",
    paragraphs: [
      "A whole spice keeps its oils locked inside until the moment you crush, toast or simmer it. That is why chefs, spice blenders and packers so often buy whole spices and grind in-house: the aroma is fuller, and the spice holds up far longer on the shelf.",
      "SpicyCenter supplies whole Indian spices wholesale to restaurants, caterers, food manufacturers, importers and distributors. Every spice is sourced from India and supplied in pack sizes from 100 gm up to 1 metric ton, so the same range works for a small trial and for a large order.",
    ],
    sections: [
      {
        heading: "Whole spices we supply",
        paragraphs: ["The range covers the whole spices Indian kitchens lean on every day:"],
        items: [
          "Green and black cardamom. Green cardamom is sweet and floral and goes into tea, desserts and biryani; black cardamom is smoky and suits rich savoury dishes.",
          "Black pepper, white pepper and long pepper. White pepper is black pepper with the outer skin removed, which gives a milder, cleaner heat for pale sauces.",
          "Star anise, nutmeg, Indian bay leaf (tej patta), roasted cumin and black cumin.",
          "Souring agents such as amchur, tamarind and kokum.",
        ],
        after: [
          "Buyers often ask first about a cardamom bulk order price or a black pepper bulk quote. Both depend on grade, crop and pack size, so send the quantity you need and we will reply with a quote.",
          "Many of these are also sold as powders. If you would rather skip grinding, the same staples are available as ground spices in a ready-to-use form, and the whole seed spices, such as cumin and coriander, are available as cumin seeds wholesale.",
        ],
      },
      {
        heading: "Buying whole spices in bulk",
        paragraphs: [
          "Grade, crop and packaging all change the price of a lot, so there is no list price on the page. To place a whole spices bulk order, pick the spices you need, tell us the quantity and where it is going, and we reply with availability and a quote. Buyers in the UK and Europe can send a whole spices wholesale enquiry through the same form, and bulk whole spices order delivery is available worldwide, including to the USA. Buyers who want a higher visual and purity standard can ask about the premium spices, and anyone placing a large order will find pack sizes, shipping and paperwork explained on the bulk spices page.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why buy whole spices instead of ground?",
        a: "Whole spices lose flavour much more slowly than ground ones. If you crush or grind them just before use, you get a stronger aroma and more control over texture. Ground spices are quicker and more consistent, so plenty of kitchens keep both.",
      },
      {
        q: "What is the difference between green and black cardamom?",
        a: "Green cardamom is small, sweet and floral and is used in tea, sweets and rice dishes. Black cardamom is larger, with a smoky aroma, and is used in savoury gravies and meat dishes. They are not interchangeable.",
      },
      {
        q: "What is the difference between black pepper and white pepper?",
        a: "Both come from the same plant. White pepper has the outer skin removed, so it is milder and less pungent and blends invisibly into light-coloured sauces. Black pepper has a stronger, sharper bite.",
      },
      {
        q: "Can I get a whole spices sample before a bulk order?",
        a: "Yes. Choose Sample request on the enquiry form and tell us which whole spice you would like to try before placing a bulk order. We will confirm what can be arranged.",
      },
      {
        q: "What pack sizes are available for whole spices?",
        a: "Pack sizes run from 100 gm up to 1 metric ton. Tell us the quantity you need and we will confirm the options.",
      },
      {
        q: "How should I store whole spices?",
        a: "Keep them in airtight containers in a cool, dry place, away from heat and direct sunlight. Stored this way, whole spices hold their aroma for much longer than ground ones.",
      },
      {
        q: "Can I order multiple spices in one enquiry?",
        a: "Yes. You can order multiple spices in one enquiry: list each spice and the quantity you need, and we will reply to all of them together.",
      },
      {
        q: "Do you deliver whole spices to the USA?",
        a: "Yes. Whole spices are delivered worldwide through enquiry, including to the USA. Add your destination and we will confirm shipping, rates and any duties or taxes with the quote.",
      },
    ],
  },
  "ground-spices": {
    slug: "ground-spices",
    title: "Bulk Ground Spices Order, Worldwide & USA | SpicyCenter",
    description:
      "Bulk ground spices order from India, delivered worldwide and to the USA: turmeric, cumin, coriander, Kashmiri chilli. 100 gm to 1 metric ton.",
    h1: "Ground Indian Spices in Bulk",
    paragraphs: [
      "Ground spices are the workhorses of a busy kitchen. They dissolve into a sauce, colour a gravy evenly and save the time of grinding by hand. For restaurants, caterers and food manufacturers, that consistency matters as much as flavour.",
      "SpicyCenter supplies ground Indian spices wholesale, sourced from India and packed from 100 gm up to 1 metric ton. Here you will find the powders Indian cooking runs on: turmeric, cumin, coriander, Kashmiri chilli, black pepper, fenugreek, clove, cinnamon, ginger, mustard, fennel, nutmeg, mace, amchur and asafoetida, among others.",
    ],
    sections: [
      {
        heading: "What each powder does in the pot",
        items: [
          "Turmeric powder gives curries and rice their golden colour and a mild, earthy taste.",
          "Cumin powder and coriander powder form the base of most everyday curry spice mixes: cumin adds warmth, coriander adds a citrusy, mellow body. Caterers who need curry spices in bulk usually start with this pair, plus turmeric and chilli.",
          "Kashmiri chilli powder brings a vivid red colour with only mild heat, so it is the usual choice when colour matters more than burn. Dried chillies are also available whole and as flakes.",
          "Black pepper powder, ginger, clove and cinnamon add heat and warmth to marinades, soups and baked goods.",
          "Asafoetida (hing) is used in tiny amounts and gives dals and vegetable dishes a savoury, onion-like depth.",
        ],
      },
      {
        heading: "Whole or ground?",
        paragraphs: [
          "Ground spices fade faster than whole ones because more of their surface is exposed to air. Kitchens that grind in-house often choose whole spices and spice seeds instead, while others keep both forms. If you are building your own recipe, you can combine the individual powders yourself or start from a ready-made blend such as garam masala.",
        ],
      },
      {
        heading: "Ordering ground spices wholesale",
        paragraphs: [
          "Colour, aroma and oil content shift with the harvest and the grind, so we confirm specifications with each quote instead of printing one description for every lot. Send us your quantity and destination, and we reply with availability and a price. Bulk ground spices order delivery is available worldwide, including to the USA. Larger buyers can look at the pack sizes, shipping and paperwork on the bulk spices page.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long do ground spices stay fresh?",
        a: "Ground spices fade faster than whole ones because more of their surface is exposed to air. Keep them in airtight containers, away from heat and direct light. We do not print best-before claims on the website, so ask us about shelf life when you enquire.",
      },
      {
        q: "I mostly need colour, not heat. What should I choose?",
        a: "Kashmiri chilli powder is the usual answer. It gives a vivid red colour with only mild heat. Mention how you plan to use it in your enquiry and we will point you to the right product.",
      },
      {
        q: "Which ground spices are most popular for restaurants and caterers?",
        a: "Turmeric, cumin, coriander, Kashmiri chilli and black pepper are the everyday staples. Tell us your menu or product type in the enquiry and we will help you choose.",
      },
      {
        q: "Are ground spices available for every spice in the catalogue?",
        a: "Many of the main spices are listed in both whole and ground form, including cumin, turmeric, coriander, black pepper, Kashmiri chilli and fenugreek. If you do not see the form you want, ask us in your enquiry.",
      },
      {
        q: "What is the largest quantity I can order?",
        a: "Pack sizes go up to 1 metric ton. If you need more than that, say so in your enquiry and we will talk it through.",
      },
      {
        q: "Can I get a sample of a ground spice?",
        a: "Yes. Choose Sample request on the enquiry form, name the spice, and we will confirm what can be arranged.",
      },
      {
        q: "Can ground spices be shipped to the USA?",
        a: "Yes. We ship ground spices worldwide, including to the USA. Share your country in the enquiry and the quote will include the shipping options.",
      },
    ],
  },
  "indian-masalas": {
    slug: "indian-masalas",
    title: "Bulk Masala Order, Worldwide & USA Delivery | SpicyCenter",
    description:
      "Bulk masala order from India: garam, tikka, sambar and chettinad masala. Delivery worldwide and to the USA. Private label enquiries welcome.",
    h1: "Indian Masalas in Bulk",
    paragraphs: [
      "A good masala is not a handful of spices thrown together. It is a balance that cooks have adjusted over generations, and it changes from one region to the next. The same ingredients, in different proportions, can taste completely different.",
      "SpicyCenter supplies traditional Indian masala blends in bulk, sourced from India, so you can place a bulk masala order for one blend or several at once. The range includes garam masala, sambar masala and chettinad masala, along with other classic mixes. Each one is listed with its own photograph, so you know exactly what you are enquiring about.",
    ],
    sections: [
      {
        heading: "Masala blends we supply",
        items: [
          "Garam masala is a blend of warming spices, such as cinnamon, cardamom, clove and pepper, usually added near the end of cooking for aroma. Pack sizes include 25 kg bags, so a garam masala bulk order in 25 kg packs is straightforward to place.",
          "Tikka masala powder is the warm, aromatic blend behind tikka marinades and sauces, and restaurants often ask for a tikka masala powder bulk quote.",
          "Sambar masala is the South Indian blend for lentil and vegetable stew. It leans on coriander, chilli and fenugreek.",
          "Chettinad masala comes from Tamil Nadu and is known for its bold, peppery, aromatic character, which suits meat and vegetable curries alike.",
        ],
      },
      {
        heading: "Why masala buyers also look at single spices",
        paragraphs: [
          "Many professional kitchens and brands use a ready-made blend for consistency and buy single powders to adjust it, such as turmeric, chilli and cumin, which are available as ground spices. Kitchens that grind and blend in-house start from whole spices instead. Finishing touches such as kasuri methi and Indian bay leaf pair naturally with masala-based gravies.",
        ],
      },
      {
        heading: "Masalas for restaurants, brands and importers",
        paragraphs: [
          "Restaurants and caterers usually want a dependable restaurant masala bulk supply, with the same taste in every delivery. A masala wholesale enquiry from the UK works the same way: send it through the form, naming the blend and the quantity. If you plan to sell under your own label, a private label masala enquiry is welcome: say so in the enquiry message and describe what you need. If you have your own recipe in mind, describe it in the enquiry and we will confirm what is possible for a custom masala blend order.",
          "Because a masala is a mix of ingredients, the full ingredient and allergen details need to be settled before a shipment is agreed. Tell us your destination country in the enquiry and we will confirm what applies. A bulk masala order can be delivered worldwide, including to the USA. Pack sizes, shipping and paperwork follow the same terms as our other bulk spices.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which masala blends do you supply?",
        a: "The catalogue includes garam masala, tikka masala powder, sambar masala and chettinad masala, along with other traditional blends. Browse the listings, or tell us in your enquiry what you are looking for.",
      },
      {
        q: "What is the difference between garam masala and curry powder?",
        a: "Garam masala is a blend of warming spices, usually added near the end of cooking for aroma. Curry powder is a ready-to-use blend that usually leans on turmeric and goes in earlier. They are not interchangeable. Our spice guide has a full comparison.",
      },
      {
        q: "Do your masalas list ingredients and allergens?",
        a: "Yes. Multi-ingredient masalas must list their ingredients and allergens before a shipment is agreed.",
      },
      {
        q: "Can I send a private label masala enquiry?",
        a: "Yes. Describe the blend, the quantity and that you want a private label in the enquiry message. We will confirm what is possible.",
      },
      {
        q: "Can I order a custom masala blend?",
        a: "Tell us about the flavour or recipe you have in mind when you enquire. We will confirm whether it can be arranged and what quantities apply.",
      },
      {
        q: "What is the difference between sambar masala and chettinad masala?",
        a: "Sambar masala is built for the South Indian lentil-and-vegetable stew and leans on coriander, chilli and fenugreek. Chettinad masala is more peppery and aromatic and is used for robust meat and vegetable curries.",
      },
      {
        q: "How do I make a masala sample request?",
        a: "Choose Sample request on the enquiry form and tell us which blend you would like to try before a bulk order. We will confirm what can be arranged.",
      },
      {
        q: "Can I order masalas for delivery to the USA?",
        a: "Yes. Masalas are delivered worldwide, including to the USA, once the ingredient and allergen details are confirmed for your country.",
      },
    ],
  },
  herbs: {
    slug: "herbs",
    title: "Bulk Dried Herbs Order, Worldwide & USA | SpicyCenter",
    description:
      "Bulk dried herbs order from India: kasuri methi and Indian bay leaf, delivered worldwide and to the USA. 100 gm to 1 metric ton.",
    h1: "Dried Indian Herbs & Seasonings in Bulk",
    paragraphs: [
      "Dried herbs do a different job from spices. They bring a green, savoury or slightly bitter note that rounds a dish off instead of driving it.",
      "SpicyCenter supplies dried Indian herbs in bulk, including fenugreek leaves, better known as kasuri methi, and Indian bay leaf, also called tej patta. Both are sourced from India and offered in pack sizes from 100 gm to 1 metric ton.",
    ],
    sections: [
      {
        heading: "Kasuri methi (dried fenugreek leaves)",
        paragraphs: [
          "Kasuri methi has a bitter-maple aroma that deepens butter-based gravies. It is crushed between the palms and stirred in near the end of cooking, and it also goes into parathas, naan and other flatbread doughs, marinades and spice rubs. It is the leaf of the fenugreek plant, so it is not the same product as fenugreek seeds. If you need the seeds or the powder, you can order fenugreek seeds and ground fenugreek powder.",
        ],
      },
      {
        heading: "Indian bay leaf (tej patta)",
        paragraphs: [
          "Indian bay leaf smells gentler and closer to cinnamon than the European bay leaf. It goes into rice, biryani and slow-cooked dishes, and it is a common companion to whole spices in a tempering. You will find it alongside cardamom, cloves and star anise among the whole spices.",
        ],
      },
      {
        heading: "Ordering dried herbs from India",
        paragraphs: [
          "Share your quantity and destination in an enquiry and we will reply with availability. Herbs like these often finish a masala-based gravy or sit beside whole spices in a tempering, so many buyers add them to a larger order. They fit easily into an order of masala blends or a wider range of wholesale spices. We arrange dried herbs bulk order delivery to the USA and worldwide through enquiry.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is kasuri methi?",
        a: "Dried fenugreek leaves. They have a bitter-maple aroma and are widely used in North Indian curries, parathas and marinades. Do not confuse them with fenugreek seeds, which are a separate product.",
      },
      {
        q: "Is Indian bay leaf the same as European bay leaf?",
        a: "No. They come from different trees. Indian bay leaf has a cinnamon-like scent, while European bay leaf is more herbal. They are not direct substitutes.",
      },
      {
        q: "Can I order fenugreek as seeds, leaves and powder?",
        a: "Yes. Fenugreek is listed in all three forms. Tell us which one you need when you enquire.",
      },
      {
        q: "How should I store kasuri methi?",
        a: "In an airtight container, away from moisture, heat and light. Crush it between your palms just before adding it to the dish, which wakes the aroma.",
      },
      {
        q: "How do I use kasuri methi in cooking?",
        a: "Crush a pinch between your palms and add it near the end of cooking, or knead it into dough for flatbreads. Adding it late preserves its aroma.",
      },
      {
        q: "Can you ship dried herbs outside India?",
        a: "Yes. We deliver worldwide through enquiry. Tell us your destination and we will confirm shipping options, rates and any duties or taxes with your quote.",
      },
    ],
  },
  seeds: {
    slug: "seeds",
    title: "Bulk Spice Seeds Order, Worldwide & USA | SpicyCenter",
    description:
      "Bulk spice seeds order from India: cumin, coriander, fennel, mustard, nigella, ajwain. Delivery worldwide and to the USA. Send an enquiry.",
    h1: "Indian Spice Seeds in Bulk",
    paragraphs: [
      "Plenty of Indian dishes begin the same way: hot oil in a pan and a spoonful of seeds. Within seconds they crackle and fill the kitchen with aroma. That is the tadka, and the seeds behind it are the heart of this category.",
      "SpicyCenter supplies Indian spice seeds wholesale, including cumin, coriander, fenugreek, fennel, mustard, nigella and ajwain, along with other seed spices. Some are used whole in tempering, others are dry-roasted and ground. All are sourced from India and packed from 100 gm up to 1 metric ton.",
    ],
    sections: [
      {
        heading: "Spice seeds and how they are used",
        items: [
          "Cumin seeds (jeera) are earthy and warm, the usual starter for a tempering. Black cumin is smaller and darker, and is used in biryani and rich gravies. Rajasthan is one of India's main cumin-growing states, and a Rajasthan cumin bulk order is easy to request: mention it in your enquiry and we will confirm availability.",
          "Coriander seeds are citrusy and mild, and are usually dry-roasted and ground.",
          "Mustard seeds pop in hot oil and add a sharp, nutty bite, especially in South Indian cooking and pickles.",
          "Fennel seeds are sweet and anise-like, used in curries and also served after meals.",
          "Fenugreek seeds are bitter and aromatic, used sparingly in tempering, pickles and spice blends.",
          "Nigella seeds (kalonji) have a slightly oniony, peppery taste and are sprinkled on naan.",
          "Ajwain (carom seeds) have a sharp, thyme-like aroma and are used in parathas, snacks and lentil dishes.",
        ],
      },
      {
        heading: "Whole seeds or powders?",
        paragraphs: [
          "Cumin, coriander, fenugreek, fennel and mustard are also available as powders, which blend quickly into sauces and rubs, so you can choose ready-made cumin and coriander powder if you do not want to grind. If you need fenugreek leaves instead of seeds, they are listed with the dried herbs, and many seed mixes end up inside finished Indian masala blends.",
        ],
      },
      {
        heading: "Ordering spice seeds in bulk",
        paragraphs: [
          "Seeds vary by crop and cleaning level, so we confirm details with each quote. Tell us your quantity and where it should go. Bulk spice seeds order delivery to the USA and worldwide is arranged through the same enquiry. Seeds are often ordered together with whole spices, so buyers who also want a black pepper bulk quote can add it to the same enquiry.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between cumin and black cumin?",
        a: "Cumin, or jeera, is the common brown seed with a warm, earthy flavour. Black cumin is smaller and darker, and is used in biryani and rich gravies. They are different spices and do not replace each other.",
      },
      {
        q: "What are nigella seeds?",
        a: "Small black seeds with a slightly oniony, peppery taste. They are sprinkled on naan and used in pickles and vegetable dishes. You may also see them sold as kalonji.",
      },
      {
        q: "Which seeds are used for tempering (tadka)?",
        a: "Cumin and mustard seeds are the usual starters, often with fenugreek or ajwain depending on the dish. They go into hot oil first, so their flavour spreads through everything that follows.",
      },
      {
        q: "What is ajwain used for?",
        a: "Ajwain, also called carom seed, has a sharp, thyme-like aroma. It goes into parathas, fried snacks and lentil dishes, and is often added in small amounts.",
      },
      {
        q: "Can I order a small pack of seeds first?",
        a: "Pack sizes start at 100 gm, so a small trial is possible. Mention it in your enquiry.",
      },
      {
        q: "Are seeds also available ground?",
        a: "Several are. Cumin, coriander, fenugreek, fennel and mustard are listed as powders as well as whole seeds. Ask us if you need a form that is not shown.",
      },
      {
        q: "Do you deliver spice seeds to the USA?",
        a: "Yes. Spice seeds go worldwide through enquiry, including to the USA. Mention your destination and we will confirm shipping and any duties with the quote.",
      },
    ],
  },
  "indian-chillies": {
    slug: "indian-chillies",
    title: "Bulk Dried Chilli Order, Worldwide & USA | SpicyCenter",
    description:
      "Bulk dried Indian chilli order: Kashmiri chilli whole, flakes and powder, delivered worldwide and to the USA. 100 gm to 1 metric ton.",
    h1: "Dried Indian Chillies in Bulk",
    paragraphs: [
      "Chilli is not only about heat. Some Indian chillies are bought mainly for colour and others for the burn, and knowing which one you need saves a lot of trial and error.",
      "Kashmiri chilli is the best-known colour chilli. It gives gravies, tandoori marinades and sauces a deep red shade with mild heat. SpicyCenter supplies it whole, as flakes and as powder, sourced from India and packed from 100 gm up to 1 metric ton. This category also holds other dried chillies and kitchen essentials, so browse the listings or tell us what you are looking for.",
    ],
    sections: [
      {
        heading: "Whole chillies, flakes or powder",
        items: [
          "Whole dried chillies keep longest and suit tempering and slow cooking.",
          "Chilli flakes add texture and visible colour to pickles, snacks, pizza-style toppings and rubs.",
          "Chilli powder blends fastest into sauces and masalas. If you want the ready-to-use form, chilli powder wholesale includes Kashmiri chilli powder.",
        ],
      },
      {
        heading: "Choosing a chilli for colour or heat",
        paragraphs: [
          "If you mostly need colour, Kashmiri chilli is the usual choice. If you need real heat, say so in the enquiry and we will confirm which dried chillies are available. Heat, colour and size depend on the variety and the crop, so we confirm these details with each quote. Chillies also sit at the heart of most blends, which you can see in the Indian masala blends.",
        ],
      },
      {
        heading: "Chillies by region",
        paragraphs: [
          "Chilli character changes with where it grows. Guntur in Andhra Pradesh is one of India's best-known chilli regions and is associated with hotter varieties, so a Guntur chilli bulk order is a common enquiry. Mention the region or variety in your enquiry and we will confirm availability.",
        ],
      },
      {
        heading: "Ordering dried chillies wholesale",
        paragraphs: [
          "Send an enquiry with your quantity and destination. We deliver dried chillies in bulk worldwide, including to the USA. Buyers who want a higher visual standard can ask about the premium Indian spices, and larger orders follow the same pack sizes, shipping and duties as other bulk Indian spices.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Kashmiri chilli very hot?",
        a: "No. It is valued for its vivid red colour and mild heat, which is why it is a favourite for tandoori marinades and gravies. Our spice guide compares it with regular chilli.",
      },
      {
        q: "Should I choose whole chillies, flakes or powder?",
        a: "Whole chillies keep longest and suit tempering. Flakes add texture and visible colour. Powder blends fastest into sauces and masalas.",
      },
      {
        q: "Which chilli should I choose if I want a lot of heat?",
        a: "Mention the heat level you need in your enquiry. Kashmiri chilli is mild, so we will confirm which other dried chillies are available if heat is the goal.",
      },
      {
        q: "Do dried chillies from India need extra documents?",
        a: "Some destinations ask for extra documents on dried spices from India. Tell us your country in the enquiry and we will confirm what applies.",
      },
      {
        q: "How should I store dried chillies?",
        a: "Keep them in an airtight container in a cool, dry place. Damp is their main enemy, because moisture leads to mould and a dull colour.",
      },
      {
        q: "Why is there no price on the page?",
        a: "Variety, crop, grade and packaging all affect the price of dried chillies. We quote for your actual order once you send your quantity and destination.",
      },
      {
        q: "Can dried chillies be delivered to the USA?",
        a: "Yes. Dried chillies are shipped worldwide through enquiry, including to the USA. Tell us your destination and we will confirm the options.",
      },
    ],
  },
  "premium-spices": {
    slug: "premium-spices",
    title: "Premium Spices Bulk Order, Worldwide & USA | SpicyCenter",
    description:
      "Premium Indian spices for bulk order, selected to a higher standard. Delivery worldwide and to the USA. Enquire for availability and a quote.",
    h1: "Premium Indian Spices",
    paragraphs: [
      "Not every lot is the same. In any harvest, some spice is bright, whole and consistent, and some is not. The premium range is for buyers who want the first kind.",
      "These premium Indian spices are selected to a higher visual and purity standard, for kitchens and brands where the spice itself is on show, whether in a grinder, a retail pack or a finished dish. Availability moves with the crop, so enquire to see what is on offer right now.",
    ],
    sections: [
      {
        heading: "Who the premium range is for",
        items: [
          "Restaurants and hotels that want a consistent look and aroma in the pot.",
          "Spice brands and packers that sell a spice by its appearance.",
          "Importers and distributors who need a clearly selected grade for their customers.",
        ],
      },
      {
        heading: "Premium or standard?",
        paragraphs: [
          "A standard lot is perfect for everyday cooking, blending and grinding. The premium range is for cases where selection matters. If origin matters to your product, mention it when you ask for a single origin spices bulk quote. Many buyers compare it with standard whole spices and ground spices, and colour-focused buyers often look at dried chillies as well.",
        ],
      },
      {
        heading: "Ordering premium spices",
        paragraphs: [
          "As with everything at SpicyCenter, there is no list price. Grade, crop and packaging set the number, so we quote it for your order. Send an enquiry with your quantity and destination, and we will confirm delivery worldwide or to the USA. Premium lots can also be part of a larger order of spices, with the same pack sizes, shipping and paperwork.",
        ],
      },
    ],
    faqs: [
      {
        q: "What makes a spice premium?",
        a: "In general, a better visual and purity selection: more uniform, cleaner and brighter. What that means in practice depends on the spice, so we confirm the grade for the lot before you order.",
      },
      {
        q: "Is every premium spice always available?",
        a: "No. Availability depends on the crop and the lot. Send an enquiry and we will reply with what we can offer.",
      },
      {
        q: "Which pack sizes are available for premium spices?",
        a: "Pack sizes run from 100 gm up to 1 metric ton, depending on availability. Tell us the quantity you need and we will confirm.",
      },
      {
        q: "How is the premium range different from standard spices?",
        a: "The premium range is selected to a higher visual and purity standard. Standard lots suit everyday cooking and blending, while premium lots are for buyers who want a more uniform and clean look.",
      },
      {
        q: "Can I get a sample before ordering?",
        a: "Yes. Choose Sample request on the enquiry form and name the spice. We will confirm what can be arranged.",
      },
      {
        q: "Why is there no price on the page?",
        a: "Grade, crop and packaging set the price of each lot, so we quote it for your order. Send an enquiry with your quantity and destination to receive a wholesale spice price quote.",
      },
      {
        q: "Is premium spice delivery available to the USA?",
        a: "Yes. Premium lots can be delivered worldwide, including to the USA, subject to availability. Send your destination with the enquiry.",
      },
    ],
  },
  "bulk-spices": {
    slug: "bulk-spices",
    title: "Bulk Spices Order Delivery Worldwide & USA | SpicyCenter",
    description:
      "Bulk spice order from India for restaurants, importers and distributors, delivered worldwide and to the USA. Packs up to 1 metric ton.",
    h1: "Bulk Indian Spices",
    paragraphs: [
      "Buying spices in bulk is a different job from buying a jar. You are thinking about consistency from one lot to the next, how it is packed, how it will travel, and what paperwork the destination needs.",
      "SpicyCenter is a bulk Indian spices supplier for restaurants, hotels, caterers, grocers, manufacturers, importers and distributors. Pack sizes include 5 kg, 10 kg, 15 kg, 20 kg and 25 kg, all the way up to 1 metric ton, across whole spices, ground spices and masalas.",
    ],
    sections: [
      {
        heading: "What you can buy in bulk",
        items: [
          "Whole spices: cardamom, black pepper, star anise and nutmeg.",
          "Ground spices: turmeric, cumin, coriander and Kashmiri chilli.",
          "Masalas: garam masala, tikka masala powder, sambar masala and chettinad masala.",
          "Spice seeds, dried herbs and dried chillies, including Kashmiri chilli.",
          "Premium Indian spices, for buyers who want a higher standard of selection.",
        ],
      },
      {
        heading: "Bulk spice order delivery worldwide and to the USA",
        paragraphs: [
          "We deliver bulk spice orders worldwide through enquiry, including to the USA. Tell us your destination and we will confirm the shipping options, the rates and any duties or taxes that apply, together with your quote.",
        ],
      },
      {
        heading: "How bulk ordering works",
        paragraphs: [
          "To place a bulk spice order from India, tell us what you need, how much, and where it is going. Send your spices wholesale enquiry through the form and we reply with availability and a quote for your order, along with shipping options and guidance on any duties or taxes that apply to your destination. There is no list price, because grade, crop and packaging change the number. If you want to test a spice first, choose Sample request on the enquiry form.",
        ],
      },
      {
        heading: "Who we supply",
        paragraphs: [
          "Restaurants, hotels, caterers and grocers who need a steady supply of everyday spices. Food manufacturers who need consistent raw material. Importers and distributors who buy wholesale spices from India for their own customers. Describe your business in the enquiry message so our reply fits your needs. UK and European buyers who want to buy spices in bulk can order the same way. Importers can send a spice import enquiry through the form, and buyers in the UAE or the USA can order the same way. If you are not sure which spice suits your product, the spice guide describes each one, and you can enquire about any Indian spice you find there.",
        ],
      },
    ],
    faqs: [
      {
        q: "What quantities can I order in bulk?",
        a: "Bulk packs include 5, 10, 15, 20 and 25 kg bags, up to 1 metric ton. Tell us the amount you need and we will confirm the options.",
      },
      {
        q: "Can I put several spices in one enquiry?",
        a: "Yes. List every spice and the quantity for each in a single enquiry, and we will answer them together.",
      },
      {
        q: "How does shipping work for bulk orders?",
        a: "Shipping depends on your quantity, destination and shipping method. We confirm the options, the rates and any duties or taxes with your quote.",
      },
      {
        q: "Can I make a spice sample request before a bulk order?",
        a: "Yes. Choose Sample request on the enquiry form and tell us which spice you want to test.",
      },
      {
        q: "Which businesses do you supply in bulk?",
        a: "Restaurants, hotels, caterers, grocers, manufacturers, importers and distributors. Choose Commercial order, Sample request or Generic product enquiry, enter your company, and describe what you need in the message.",
      },
      {
        q: "Why is there no price listed for bulk spices?",
        a: "Grade, crop and packaging all change the price of a lot. Send your quantity and destination and we will send you a wholesale spice price quote for your actual order.",
      },
      {
        q: "Can I get bulk spices delivered to the USA or worldwide?",
        a: "Yes. We deliver worldwide through enquiry, including to the USA. Tell us your destination and we will confirm shipping options, rates and any duties or taxes with your quote.",
      },
    ],
  },
};

export function getCategoryBatch1(slug: string): CategoryBatch1Page | undefined {
  return categoryBatch1Pages[slug];
}
