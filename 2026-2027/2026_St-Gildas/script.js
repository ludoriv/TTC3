const photos = 
['TTC_StGildas_select/image1.jpg', 'TTC_StGildas_select/image2.jpg', 'TTC_StGildas_select/image3.jpg', 'TTC_StGildas_select/image4.jpg', 'TTC_StGildas_select/image5.jpg', 'TTC_StGildas_select/image6.jpg', 'TTC_StGildas_select/image7.jpg', 'TTC_StGildas_select/IMG_2528.jpg', 'TTC_StGildas_select/IMG_2531.jpg', 'TTC_StGildas_select/IMG_2537.jpg', 'TTC_StGildas_select/IMG_2541.jpg', 'TTC_StGildas_select/IMG_2544.jpg', 'TTC_StGildas_select/IMG_2551.jpg', 'TTC_StGildas_select/IMG_2553.jpg', 'TTC_StGildas_select/IMG_2554.jpg', 'TTC_StGildas_select/IMG_2555.jpg', 'TTC_StGildas_select/IMG_2557.jpg', 'TTC_StGildas_select/IMG_2559.jpg', 'TTC_StGildas_select/IMG_2561.jpg', 'TTC_StGildas_select/IMG_2563.jpg', 'TTC_StGildas_select/IMG_2564.jpg', 'TTC_StGildas_select/IMG_2569.jpg', 'TTC_StGildas_select/IMG_2570.jpg', 'TTC_StGildas_select/IMG_2571.jpg', 'TTC_StGildas_select/IMG_2577.jpg', 'TTC_StGildas_select/IMG_2578.jpg', 'TTC_StGildas_select/IMG_2588.jpg', 'TTC_StGildas_select/IMG_2589.jpg']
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