// Everything to change before showing this demo to a restaurant.
export const PLACE = {
  name: "SwaadGhar",
  tagline: "Family restaurant in Bokaro Steel City",
  // 10-digit mobile without +91. Empty: WhatsApp asks which contact, Call is hidden.
  phone: "",
  address: "Sector 4, Bokaro Steel City, Jharkhand (sample address)",
  mapQuery: "Sector 4, Bokaro Steel City",
  opens: "11:00",
  closes: "22:30",
  hoursText: "Every day, 11:00 am to 10:30 pm",
  // Dishes shown on the first screen. Names must match the menu.
  picks: ["Paneer tikka", "Mutton handi", "Veg biryani", "Gulab jamun (2)"],
  // Sample prices in rupees.
  menu: [
    { section: "Starters", items: [
      { name: "Paneer tikka", price: 180, veg: true },
      { name: "Veg spring roll", price: 120, veg: true },
      { name: "Chicken 65", price: 220, veg: false },
    ] },
    { section: "Main course", items: [
      { name: "Dal makhani", price: 160, veg: true },
      { name: "Kadai paneer", price: 210, veg: true },
      { name: "Chicken curry", price: 240, veg: false },
      { name: "Mutton handi", price: 340, veg: false },
    ] },
    { section: "Rice and bread", items: [
      { name: "Veg biryani", price: 160, veg: true },
      { name: "Chicken biryani", price: 220, veg: false },
      { name: "Tandoori roti", price: 20, veg: true },
      { name: "Butter naan", price: 45, veg: true },
    ] },
    { section: "Sweets and drinks", items: [
      { name: "Gulab jamun (2)", price: 50, veg: true },
      { name: "Sweet lassi", price: 60, veg: true },
    ] },
  ],
};

// "Website by" line. Fill in your own name and number.
export const DEVELOPER = { name: "Your web developer", phone: "" };
