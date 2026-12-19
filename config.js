// Cấu hình chung cho website Nhà Sữa Stay. Sửa giá, giờ, liên hệ ở đây.
window.NS_CONFIG = {
  supabaseUrl: "https://hinigzoptnptumnyshkn.supabase.co",
  supabaseKey: "sb_publishable_F0-ehhJJVOCZbbKZVexrfw_GhislFgd",
  zalo: "0898877552",
  phoneText: "0898 877 552",
  address: "A54, Đường N9, KP Vinh Thạnh, P. Trấn Biên, Đồng Nai",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=A54+%C4%90%C6%B0%E1%BB%9Dng+N9+Vinh+Th%E1%BA%A1nh+Bi%C3%AAn+H%C3%B2a",
  // Giá (nghìn đồng) – phải khớp với hàm nhasua_create_booking trong database
  price: { first2h: 210, extraHour: 50, overnight: 450, day: 600 },
  overnight: { start: 21, hours: 13, label: "21:00 → 10:00 hôm sau" },
  day: { start: 14, hours: 22, label: "14:00 → 12:00 hôm sau" },
  hourly: { open: 8, lastStart: 22, maxHours: 12 },
  cleanBufferMin: 30,
  rooms: [
    { id: "hong", name: "Phòng Hồng", color: "#ff7eb6", tag: "Phòng quốc dân",
      line: "Ban công đầy nắng, bếp mini màu hồng, giường êm cạnh cửa sổ lớn.",
      feats: ["Ban công riêng", "Bếp mini hồng", "Máy chiếu Netflix", "Cửa sổ lớn"],
      photos: 10 },
    { id: "xanh-vuon", name: "Phòng Xanh Vườn", color: "#7ed6a5", tag: "Có bồn tắm giữa vườn",
      line: "Bồn tắm ngoài trời giữa vườn hoa, giường LED, rèm ren lãng mạn.",
      feats: ["Bồn tắm ngoài trời", "Vườn hoa riêng", "Giường LED", "Máy chiếu phim"],
      photos: 7 },
    { id: "xanh-duong", name: "Phòng Xanh Dương", color: "#7cc4ff", tag: "Mát như gió biển",
      line: "Gạch caro xanh, ánh sáng dịu, máy chiếu và giường êm cho một giấc thật sâu.",
      feats: ["Máy chiếu phim", "Bếp caro xanh", "Góc bàn xinh", "Ánh sáng dịu"],
      photos: 6 }
  ]
};
