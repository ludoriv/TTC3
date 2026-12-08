const photos = 
['Riv_2026/Chris_Hélène_Riv_2026.jpg', 'Riv_2026/Chris_Pat_Riv_2026.jpg', 'Riv_2026/IMG_20261129_142608.jpg', 'Riv_2026/Les_8_Leucate_2026_s.jpg', 'Riv_2026/Les_8_Leucate_Riv_2026.jpg', 'Riv_2026/Tablée_7_Riv_2026.jpg', 'Riv_2026/Val_Lud_Riv_2026.jpg', 'Riv_2026/Val_Magrets_Riv_2026.jpg', 'Riv_2026/Vue_Leucate_FD_Riv_2026.jpg', 'Riv_2026/Yves_Riv_2026.jpg']
let current = 0;
const img = document.getElementById("photo");
document.getElementById("next").addEventListener("click", () => {
  current = (current + 1) % photos.length;
  img.src = photos[current];
});

document.getElementById("prev").addEventListener("click", () => {
  current = (current - 1 + photos.length) % photos.length;
  img.src = photos[current];
});