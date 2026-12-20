// ============================================================
//  1) SHOP SETTINGS: change these first
// ============================================================
const SHOP = {
  name: "Rida Bangladesh",
  city: "Rajshahi",
  whatsapp: "8801409477673",      // country code + number, no + or spaces
  phoneDisplay: "01409-477673",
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
//  3) PRODUCTS
//  One line per product:
//  P(group, category, brand, "product name", price, "flags", "image")
//
//  price : BDT number, or 0 to show "Call for Price"
//  flags : any of  hot  new  out   (example: "hot new" or "out" or "")
//          hot = shows in the Hot Products section with a HOT badge
//          new = NEW! badge     out = Sold Out
//  image : optional. Your own photo, e.g. "images/hp15.jpg".
//          Leave it out and the site shows a clean icon for the category.
// ============================================================
const P = (group, category, brand, name, price, flags = "", image = "") => ({
  group, category, brand, name, price, image,
  stock: flags.includes("out") ? "out" : "in",
  isNew: flags.includes("new"),
  hot: flags.includes("hot")
});

const PRODUCTS = [
  // ---------- Laptop ----------
  P("Laptop","HP Laptop","HP","HP 15 Intel Core i3 15.6 Inch FHD Laptop",0,"hot new"),
  P("Laptop","HP Laptop","HP","HP 250 G10 Intel Core i5 15.6 Inch Laptop",0,""),
  P("Laptop","HP Laptop","HP","HP Pavilion 14 Intel Core i5 Laptop",0,"hot"),
  P("Laptop","Dell Laptop","Dell","Dell Inspiron 15 Intel Core i5 Laptop",0,"hot new"),
  P("Laptop","Dell Laptop","Dell","Dell Vostro 14 Intel Core i3 Laptop",0,"out"),
  P("Laptop","Dell Laptop","Dell","Dell Latitude 5420 Core i5 Business Laptop",0,""),
  P("Laptop","Lenovo Laptop","Lenovo","Lenovo IdeaPad Slim 3 Core i5 8GB 512GB SSD",0,"hot new"),
  P("Laptop","Lenovo Laptop","Lenovo","Lenovo ThinkPad E14 Core i5 Laptop",0,""),
  P("Laptop","Lenovo Laptop","Lenovo","Lenovo LOQ Gaming Laptop RTX 3050",0,"hot"),
  P("Laptop","Acer Laptop","Acer","Acer Aspire 3 Ryzen 5 15.6 Inch Laptop",0,""),
  P("Laptop","Acer Laptop","Acer","Acer Nitro V Gaming Laptop",0,"new"),
  P("Laptop","Asus Laptop","Asus","ASUS Vivobook 15 Core i3 8GB 256GB SSD",0,""),
  P("Laptop","Asus Laptop","Asus","ASUS TUF Gaming F15 Laptop",0,"hot"),

  // ---------- Computer Components ----------
  P("Computer Components","Processor","Intel","Intel Core i3 12100F Processor (Boxed)",0,"hot"),
  P("Computer Components","Processor","Intel","Intel Core i5 12400F Processor (Boxed)",0,"hot new"),
  P("Computer Components","Processor","Intel","Intel Core i7 12700K Processor (Boxed)",0,""),
  P("Computer Components","Processor","AMD","AMD Ryzen 5 5600 Processor",0,"hot"),
  P("Computer Components","Processor","AMD","AMD Ryzen 7 5700X Processor",0,""),
  P("Computer Components","Motherboard","Gigabyte","Gigabyte B450M Motherboard",0,""),
  P("Computer Components","Motherboard","MSI","MSI PRO B660M-E DDR4 Motherboard",0,"hot"),
  P("Computer Components","Motherboard","Asus","ASUS Prime H610M-K DDR4 Motherboard",0,"new"),
  P("Computer Components","RAM","Corsair","Corsair Vengeance 16GB DDR4 3200MHz RAM",0,"hot"),
  P("Computer Components","RAM","Kingston","Kingston Fury 8GB DDR4 3200MHz RAM",0,"hot"),
  P("Computer Components","RAM","Adata","Adata 8GB DDR4 3200MHz Laptop RAM",0,""),
  P("Computer Components","SSD","Samsung","Samsung 980 500GB NVMe SSD",0,"hot new"),
  P("Computer Components","SSD","Kingston","Kingston NV2 1TB NVMe SSD",0,"new"),
  P("Computer Components","SSD","WD","WD Green 480GB SATA SSD",0,"hot"),
  P("Computer Components","Hard Disk","Seagate","Seagate Barracuda 1TB Desktop HDD",0,""),
  P("Computer Components","Hard Disk","WD","WD Blue 2TB Desktop HDD",0,""),
  P("Computer Components","Graphics Card","MSI","MSI GeForce GTX 1650 4GB Graphics Card",0,"out"),
  P("Computer Components","Graphics Card","Gigabyte","Gigabyte RTX 3060 12GB Graphics Card",0,"hot"),
  P("Computer Components","Power Supply","Corsair","Corsair CV550 550W Power Supply",0,""),
  P("Computer Components","Power Supply","Cooler Master","Cooler Master MWE 650W Power Supply",0,""),
  P("Computer Components","Casing","Cooler Master","Cooler Master MasterBox Q300L Casing",0,"hot"),
  P("Computer Components","Casing","Deepcool","Deepcool Macube 110 Casing",0,"new"),

  // ---------- Monitors ----------
  P("Monitors","Dell Monitor","Dell","Dell 22 Inch Full HD Monitor",0,"hot"),
  P("Monitors","Dell Monitor","Dell","Dell 24 Inch IPS Monitor",0,""),
  P("Monitors","HP Monitor","HP","HP 24 Inch FHD IPS Monitor",0,"hot new"),
  P("Monitors","HP Monitor","HP","HP 27 Inch FHD Monitor",0,""),
  P("Monitors","Samsung Monitor","Samsung","Samsung 27 Inch Curved Monitor",0,""),
  P("Monitors","Acer Monitor","Acer","Acer Nitro 27 Inch 165Hz Gaming Monitor",0,"out"),
  P("Monitors","MSI Monitor","MSI","MSI 24 Inch 144Hz Gaming Monitor",0,"hot"),

  // ---------- Computer Accessories ----------
  P("Computer Accessories","Mouse","Logitech","Logitech B170 Wireless Mouse",0,"hot"),
  P("Computer Accessories","Mouse","A4Tech","A4Tech Optical Wired Mouse",0,""),
  P("Computer Accessories","Keyboard","A4Tech","A4Tech Keyboard and Mouse Combo",0,""),
  P("Computer Accessories","Keyboard","Redragon","Redragon Mechanical Gaming Keyboard",0,"hot new"),
  P("Computer Accessories","Headphone","Sony","Sony Wired Headphone",0,"new"),
  P("Computer Accessories","Headphone","Havit","Havit Gaming Headset with Mic",0,"hot"),
  P("Computer Accessories","Speaker","Edifier","Edifier 2.0 Multimedia Speaker",0,""),
  P("Computer Accessories","Webcam","Logitech","Logitech C270 HD Webcam",0,"hot"),
  P("Computer Accessories","Pen Drive","SanDisk","SanDisk 64GB USB 3.0 Pen Drive",0,"hot"),
  P("Computer Accessories","Pen Drive","Kingston","Kingston 32GB USB Pen Drive",0,""),
  P("Computer Accessories","UPS","APC","APC 650VA UPS",0,"hot"),
  P("Computer Accessories","UPS","Power Guard","Power Guard 1000VA UPS",0,""),

  // ---------- Networking & Office ----------
  P("Networking & Office","Router","TP-Link","TP-Link Archer C6 Dual Band Wi-Fi Router",0,"hot new"),
  P("Networking & Office","Router","Tenda","Tenda 300Mbps Wi-Fi Router",0,"hot"),
  P("Networking & Office","Router","Mercusys","Mercusys AC1200 Wi-Fi Router",0,""),
  P("Networking & Office","Printer","Canon","Canon Inkjet All-in-One Printer",0,""),
  P("Networking & Office","Printer","Epson","Epson EcoTank L3250 Printer",0,"hot"),
  P("Networking & Office","Printer","HP","HP LaserJet Pro Mono Printer",0,"new")
];
