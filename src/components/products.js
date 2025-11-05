const products = [
  {
    _id: 1,
    title: "Wireless Headphones",
    price: "₹1,999",
    image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_UL320_.jpg",
    category: "Electronics"
  },
  {
    _id: 2,
    title: "Smart Watch",
    price: "₹2,499",
    image: "https://m.media-amazon.com/images/I/61epn29QG0L._AC_UL320_.jpg",
    category: "Electronics"
  },
  {
    _id: 3,
    title: "Bluetooth Speaker",
    price: "₹999",
    image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTBvYuvXCWnlDTdIi7YJFx8THqpM5cwGFTcbTOA-be5MuT4mtClJFGt0LelqBPUoAKxTjq0npjel8cnGRtelmwTES69MWlAXud8AqjzZm-bWy6-DNJ_gtWkng",
    category: "Electronics"
  },
  {
    _id: 4,
    title: "Fitness Band",
    price: "₹2,299",
    image: "https://m.media-amazon.com/images/I/51Rgdemy0gL._AC_UY327_FMwebp_QL65_.jpg",
    category: "Fashion"
  },
  {
    _id: 5,
    title: "USB Flash Drive",
    price: "₹499",
    image: "https://media.istockphoto.com/id/476801528/photo/black-foading-thumb-drive-with-clipping-path.jpg?s=612x612&w=0&k=20&c=9Ji3iIQGSt_pY9gml6HzRzn4SESe57gjKMiU7tmaIcs=",
    category: "Electronics"
  },
  {
    _id: 6,
    title: "Laptop Backpack",
    price: "₹1,199",
    image: "https://www.fgear.in/cdn/shop/files/1_9822ae18-0551-41fa-8cc1-1745a1359531.jpg?v=1717826522&width=1946",
    category: "Fashion"
  },
  {
    _id: 7,
    title: "Gaming Mouse",
    price: "₹799",
    image: "https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_UL320_.jpg",
    category: "Electronics"
  },
  {
    _id: 8,
    title: "Mechanical Keyboard",
    price: "₹2,999",
    image: "https://media.istockphoto.com/id/1396231106/photo/gaming-keyboard-with-backlight.jpg?s=612x612&w=0&k=20&c=V7prxIMe3fMyjk2lI0Fr6l523xyj4bzf-cnY84wE7RQ=",
    category: "Electronics"
  },
  {
    _id: 9,
    title: "External Hard Drive",
    price: "₹4,499",
    image: "https://m.media-amazon.com/images/I/81tjLksKixL._AC_UL320_.jpg",
    category: "Electronics"
  },
  {
    _id: 10,
    title: "Portable Charger",
    price: "₹1,299",
    image: "https://media.istockphoto.com/id/1126642401/photo/power-bank-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=FMMhXxZql2guHigJvPDsi6S5Bp_QT6OsfZnD6kqcc3U=",
    category: "Electronics"
  },
  {
    _id: 11,
    title: "LED Monitor",
    price: "₹7,999",
    image: "https://m.media-amazon.com/images/I/81QpkIctqPL._AC_UL320_.jpg",
    category: "Electronics"
  },
  {
    _id: 12,
    title: "Smartphone",
    price: "₹14,999",
    image: "https://m.media-amazon.com/images/I/71d7rfSl0wL._AC_UL320_.jpg",
    category: "Electronics"
  },
  {
    _id: 13,
    title: "Tablet",
    price: "₹9,999",
    image:"https://media.istockphoto.com/id/1133692668/photo/new-apple-computers-ipad-pro-tablet.jpg?s=612x612&w=0&k=20&c=XD5YVOtbS6--hxTEa_aiQ2AZBCR8UVE4W_ZA9mMJxPg=",
    category: "Electronics"
  },
  {
    _id: 14,
    title: "Wireless Earbuds",
    price: "₹1,499",
    image: "https://media.istockphoto.com/id/1830748183/photo/bluetooth-earbuds-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=0M5YW0pMMBjxYmLkX7rEw-5obzBYLfL0vWT_I29bOHA=",
    category: "Electronics"
  },
  {
    _id: 15,
    title: "Action Camera",
    price: "₹3,999",
    image: "https://media.istockphoto.com/id/1310250081/photo/new-4k-action-camera-on-a-suction-mount-in-black-color-isolated-white-background.jpg?s=612x612&w=0&k=20&c=SB8mVrlVLYTllQ5Ij7P3TX3eqA2Pm6P1VtZ-NHq2ah0=",
    category: "Electronics"
  },
  {
    _id: 16,
    title: "Smart TV",
    price: "₹19,999",
    image: "https://media.istockphoto.com/id/467946398/photo/contemporary-curved-led-smart-tv-design.webp?a=1&b=1&s=612x612&w=0&k=20&c=1YudQp1k2tsJycyTLUFm3cSWiw5xTiY4ZPwH7d0DxJs=",
    category: "Electronics"
  },
  {
    _id: 17,
    title: "Coffee Maker",
    price: "₹2,299",
    image: "https://media.istockphoto.com/id/177395430/photo/a-black-coffee-maker-with-green-led-lights.jpg?s=612x612&w=0&k=20&c=XWaVCaA1SUuZIf6wKpfIJSnPT32djdgWMC7d7Y89BuA=",
    category: "Grocery"
  },
  {
    _id: 18,
    title: "Electric Kettle",
    price: "₹899",
    image: "https://media.istockphoto.com/id/891596906/photo/kettle.jpg?s=612x612&w=0&k=20&c=jFqBzmaKQXRPMa46eyLMaPuzG-1TVys6p-uLZ0zfFHc=",
    category: "Grocery"
  },
  {
    _id: 19,
    title: "Air Purifier",
    price: "₹6,499",
    image:"https://media.istockphoto.com/id/2167532918/photo/air-purifier.jpg?s=612x612&w=0&k=20&c=3Rtu3gwWk_z2Yfp5o3MHM10xIAqBfNEsA-OZp6umtIs=",
    category: "Electronics"
  },
  {
    _id: 20,
    title: "Room Heater",
    price: "₹1,799",
    image: "https://media.istockphoto.com/id/498768226/photo/electric-heater-on-laminate-floor-in-the-room.webp?a=1&b=1&s=612x612&w=0&k=20&c=le5M2G9GqpPRDvUwqx39djwEXtfX7N7J9D8C6vsviPg=",
    category: "Electronics"
  },
  {
    _id: 21,
    title: "Digital SLR Camera",
    price: "₹24,999",
    image: "https://media.istockphoto.com/id/96826250/photo/digital-camera-with-clipping-path.jpg?s=612x612&w=0&k=20&c=ceAF827zi_UfczajJAWkXowWxdu5tfisZHRoCiSq94w=",
    category: "Electronics"
  },
  {
    _id: 22,
    title: "Tripod Stand",
    price: "₹799",
    image: "https://media.istockphoto.com/id/461910689/photo/movie-camera-isolated.jpg?s=612x612&w=0&k=20&c=j78YQRxgcf1orAVXpo4Vpu-yxglsoYhsenw5VGiUuMw=",
    category: "Electronics"
  },
  {
    _id: 23,
    title: "Wireless Router",
    price: "₹1,499",
    image: "https://media.istockphoto.com/id/157587297/photo/wireless-router.jpg?s=612x612&w=0&k=20&c=ZdgYv9JpxJpyqYa0If_ZJyi5EYl-eih_mIk-Ku06oWY=",
    category: "Electronics"
  },
  {
    _id: 24,
    title: "Smart Light Bulb",
    price: "₹499",
    image: "https://media.istockphoto.com/id/2153343220/photo/smart-bulb-multi-color-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=Phe-cHRngBV_wIcKQ9UwCiBwr4oPI589-Vl89GYBirk=",
    category: "Electronics"
  },
  {
    _id: 25,
    title: "Robot Vacuum",
    price: "₹12,999",
    image: "https://media.istockphoto.com/id/2153345100/photo/home-robotic-vacuum-cleaner-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=ImKl8r6AnSlumYKG3QhIqnYcra2aBHMYTpZbq8rl4Vs=",
    category: "Electronics"
  },
  {
    _id: 26,
    title: "Electric Toothbrush",
    price: "₹1,299",
    image: "https://media.istockphoto.com/id/599249586/photo/electric-toothbrush.jpg?s=612x612&w=0&k=20&c=wXOp_DRJsC2osJYUQy-drHbpi1UlZq4HOThSPgNYvyE=",
    category: "Grocery"
  },
  {
    _id: 27,
    title: "Hair Dryer",
    price: "₹999",
    image: "https://media.istockphoto.com/id/530503076/vector/hair-dryer.jpg?s=612x612&w=0&k=20&c=iWiDoRjc9WtU7SRqVuoHIi-oFJO7FoqOXdSr7ROO0dM=",
    category: "Fashion"
  },
  {
    _id: 28,
    title: "Induction Cooktop",
    price: "₹2,499",
    image: "https://media.istockphoto.com/id/2222710103/vector/modern-induction-cooker-panel-with-touch-control-buttons.jpg?s=612x612&w=0&k=20&c=32QF-XpXSQwfbWqbr_UzTOb3ENPMSQZ197WYwV3Ghb0=",
    category: "Grocery"
  },
  {
    _id: 29,
    title: "Mixer Grinder",
    price: "₹2,199",
    image: "https://media.istockphoto.com/id/507462278/photo/metallic-kitchen-appliances-blender-toaster-coffee-machine-m.jpg?s=612x612&w=0&k=20&c=VO-UUGLwiNWW5XCsDzZwfDXcJs-Pti0A57-TJyvMM60=",
    category: "Grocery"
  },
  {
    _id: 30,
    title: "Water Purifier",
    price: "₹7,999",
    image: "https://m.media-amazon.com/images/I/51YHUeov2KL._AC_UL480_FMwebp_QL65_.jpg",
    category: "Grocery"
  },
  {
    _id: 31,
    title: "Ceiling Fan",
    price: "₹1,499",
    image: "https://media.istockphoto.com/id/967902786/photo/ceiling-fan.jpg?s=612x612&w=0&k=20&c=wWsr-p_ZCMtxs3NfRUxdhfy6wj2K6IQlAyjIlbkpzJ0=",
    category: "Electronics"
  },
  {
    _id: 32,
    title: "Table Lamp",
    price: "₹2,999",
    image: "https://media.istockphoto.com/id/155437355/photo/table-lamp.jpg?s=612x612&w=0&k=20&c=dE5ZHBYnSYEymEpJEFr1PzQHRKQTP5LK055ufw2cjq8=",
    category: "Electronics"
  },
  {
    _id: 33,
    title: "Wall Clock",
    price: "₹399",
    image: "https://media.istockphoto.com/id/597276512/photo/wall-clock-isolated-on-white-ten-past-ten.jpg?s=612x612&w=0&k=20&c=lKvvdbmDXzEDA8SobtWTraysYFAhbFENDrZdbmv36Zk=",
    category: "Electronics"
  },
  {
    _id: 34,
    title: "Sewing Machine",
    price: "₹5,499",
    image: "https://media.istockphoto.com/id/184768606/photo/antique-sewing-machine.jpg?s=612x612&w=0&k=20&c=D6iPlLrW3fYBSeX5A9hj36zKsKo18q38k1f8Q3frylo=",
    category: "Fashion"
  },
  {
    _id: 35,
    title: "Steam Iron",
    price: "₹1,299",
    image: "https://media.istockphoto.com/id/2218985771/photo/iron.jpg?s=612x612&w=0&k=20&c=_K6TlWdp-H4zXCvne8Tc9E8gaDGG9-WAgCxi8YGw4xs=",
    category: "Fashion"
  },
  {
    _id: 36,
    title: "Electric Tandoor",
    price: "₹2,999",
    image: "https://media.istockphoto.com/id/1355718727/photo/compact-home-tandoor.jpg?s=612x612&w=0&k=20&c=ZU3mDv6elZVFQu3WpWR0Tj_UOt74IzBHcYQygH0Sm8M=",
    category: "Grocery"
  },
  {
    _id: 37,
    title: "Rice Cooker",
    price: "₹1,799",
    image: "https://media.istockphoto.com/id/187333822/photo/electric-rice-cooker.jpg?s=612x612&w=0&k=20&c=YdVeu8NorPE7YsiqXKW43NF-QPWhVZfkfFABcwmlotU=",
    category: "Grocery"
  },
  {
    _id: 38,
    title: "Toaster",
    price: "₹899",
    image: "https://media.istockphoto.com/id/147019976/photo/silver-toaster.jpg?s=612x612&w=0&k=20&c=Qb51L_qhfk5nKAsxSdnQyJFFTXXkQofRncB5YX1JO_o=",
    category: "Grocery"
  },
  {
    _id: 39,
    title: "Juicer",
    price: "₹1,499",
    image: "https://media.istockphoto.com/id/935760796/photo/juicer.jpg?s=612x612&w=0&k=20&c=cQdCgJPA58w-QznaHtaiLF3wtnI6kt7F0tkz5lliqM8=",
    category: "Grocery"
  },
  {
    _id: 40,
    title: "Hand Blender",
    price: "₹799",
    image: "https://media.istockphoto.com/id/119602648/photo/isolated-blender.jpg?s=612x612&w=0&k=20&c=Ym7aFh2zo_dtq3OXgOYIAOU98ZLSWQCC6if9dbtTAQs=",
    category: "Grocery"
  },
];
export default products;