// ============================================================
//  1) SHOP SETTINGS: change these first
// ============================================================
const SHOP = {
  name: "Rida Bangladesh",
  city: "Rajshahi",
  whatsapp: "+88 01409-477673",      // country code + number, no + or spaces
  phoneDisplay: "01409477673",
  address: "Your shop address, Rajshahi",
  hours: "Sat–Thu, 10:00 AM – 8:00 PM",
  facebook: "#"                    // your Facebook page link
};

// ============================================================
//  2) HOME PAGE SECTIONS (one block per group, tabs by brand or category)
// ============================================================
const SECTIONS = [
  { group: "Laptop",               title: "All Laptops",          tabs: "brand" },
  { group: "Computer Components",  title: "Computer Components",  tabs: "category" },
  { group: "Monitors",             title: "Monitors",             tabs: "brand" },
  { group: "Computer Accessories", title: "Computer Accessories", tabs: "category" },
  { group: "Networking & Office",  title: "Networking & Office",  tabs: "category" }
];

// ============================================================
//  3) PRODUCTS: add, remove or edit lines
//  price: BDT number, or 0 to show "Call for Price"
//  stock: "in" or "out"      isNew: true shows the NEW! badge
//  image: "images/file.jpg" (your own photo) or "" for none
// ============================================================
const PRODUCTS = [
  // ---- Laptop ----
  { group:"Laptop", category:"HP Laptop",     brand:"HP",     name:"HP 15 Intel Core i3 15.6 Inch FHD Laptop",       price:0, stock:"in",  isNew:true,  image:"" },
  { group:"Laptop", category:"HP Laptop",     brand:"HP",     name:"HP 250 G10 Intel Core i5 15.6 Inch Laptop",      price:0, stock:"in",  isNew:false, image:"" },
  { group:"Laptop", category:"Dell Laptop",   brand:"Dell",   name:"Dell Inspiron 15 Intel Core i5 Laptop",          price:0, stock:"in",  isNew:true,  image:"" },
  { group:"Laptop", category:"Dell Laptop",   brand:"Dell",   name:"Dell Vostro 14 Intel Core i3 Laptop",            price:0, stock:"out", isNew:false, image:"" },
  { group:"Laptop", category:"Lenovo Laptop", brand:"Lenovo", name:"Lenovo IdeaPad Slim 3 Core i5 8GB 512GB SSD",    price:0, stock:"in",  isNew:true,  image:"" },
  { group:"Laptop", category:"Acer Laptop",   brand:"Acer",   name:"Acer Aspire 3 Ryzen 5 15.6 Inch Laptop",         price:0, stock:"in",  isNew:false, image:"" },
  { group:"Laptop", category:"Asus Laptop",   brand:"Asus",   name:"ASUS Vivobook 15 Core i3 8GB 256GB SSD",         price:0, stock:"in",  isNew:false, image:"" },

  // ---- Computer Components ----
  { group:"Computer Components", category:"Processor",     brand:"Intel",    name:"Intel Core i5 Processor (Boxed)",         price:0, stock:"in",  isNew:true,  image:"" },
  { group:"Computer Components", category:"Processor",     brand:"AMD",      name:"AMD Ryzen 5 Processor (Boxed)",           price:0, stock:"in",  isNew:false, image:"" },
  { group:"Computer Components", category:"Motherboard",   brand:"Gigabyte", name:"Gigabyte B450M Motherboard",              price:0, stock:"in",  isNew:false, image:"" },
  { group:"Computer Components", category:"RAM",           brand:"Corsair",  name:"Corsair Vengeance 16GB DDR4 3200MHz RAM", price:0, stock:"in",  isNew:false, image:"" },
  { group:"Computer Components", category:"SSD",           brand:"Samsung",  name:"Samsung 980 500GB NVMe SSD",              price:0, stock:"in",  isNew:true,  image:"" },
  { group:"Computer Components", category:"Hard Disk",     brand:"Seagate",  name:"Seagate Barracuda 1TB Desktop HDD",       price:0, stock:"in",  isNew:false, image:"" },
  { group:"Computer Components", category:"Graphics Card", brand:"MSI",      name:"MSI GeForce GTX 1650 4GB Graphics Card",  price:0, stock:"out", isNew:false, image:"" },
  { group:"Computer Components", category:"Power Supply",  brand:"Corsair",  name:"Corsair CV550 550W Power Supply",         price:0, stock:"in",  isNew:false, image:"" },

  // ---- Monitors ----
  { group:"Monitors", category:"Dell Monitor",    brand:"Dell",    name:"Dell 22 Inch Full HD Monitor",           price:0, stock:"in", isNew:false, image:"" },
  { group:"Monitors", category:"HP Monitor",      brand:"HP",      name:"HP 24 Inch FHD IPS Monitor",             price:0, stock:"in", isNew:true,  image:"" },
  { group:"Monitors", category:"Samsung Monitor", brand:"Samsung", name:"Samsung 27 Inch Curved Monitor",         price:0, stock:"in", isNew:false, image:"" },
  { group:"Monitors", category:"Acer Monitor",    brand:"Acer",    name:"Acer Nitro 27 Inch 165Hz Gaming Monitor",price:0, stock:"out",isNew:false, image:"" },

  // ---- Computer Accessories ----
  { group:"Computer Accessories", category:"Mouse",     brand:"Logitech", name:"Logitech Wireless Mouse",             price:0, stock:"in", isNew:false, image:"" },
  { group:"Computer Accessories", category:"Keyboard",  brand:"A4Tech",   name:"A4Tech Keyboard and Mouse Combo",     price:0, stock:"in", isNew:false, image:"" },
  { group:"Computer Accessories", category:"Headphone", brand:"Sony",     name:"Sony Wired Headphone",                price:0, stock:"in", isNew:true,  image:"" },
  { group:"Computer Accessories", category:"Pen Drive", brand:"SanDisk",  name:"SanDisk 64GB USB 3.0 Pen Drive",      price:0, stock:"in", isNew:false, image:"" },
  { group:"Computer Accessories", category:"UPS",       brand:"APC",      name:"APC 650VA UPS",                       price:0, stock:"in", isNew:false, image:"" },

  // ---- Networking & Office ----
  { group:"Networking & Office", category:"Router",  brand:"TP-Link", name:"TP-Link Dual Band Wi-Fi Router",   price:0, stock:"in", isNew:true,  image:"" },
  { group:"Networking & Office", category:"Router",  brand:"Tenda",   name:"Tenda 300Mbps Wi-Fi Router",       price:0, stock:"in", isNew:false, image:"" },
  { group:"Networking & Office", category:"Printer", brand:"Canon",   name:"Canon Inkjet All-in-One Printer",  price:0, stock:"in", isNew:false, image:"" },
  { group:"Networking & Office", category:"Printer", brand:"Epson",   name:"Epson EcoTank Printer",            price:0, stock:"in", isNew:false, image:"" }
];
