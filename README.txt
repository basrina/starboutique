STAR BOUTIQUE - Static Website
==============================

HOW TO RUN
1. Extract the ZIP.
2. Open index.html in any web browser. No server, database or install is needed.

PAGES
index.html, about.html, services.html, prices.html, gallery.html, booking.html, contact.html

FOLDERS
assets/css/style.css      all styling
assets/js/script.js       menu, gallery filter and lightbox, WhatsApp enquiry form
assets/images/logo.jpg    your original horizontal logo (not edited)
assets/images/gallery/    SAMPLE placeholder images (clearly marked as samples)
assets/fonts/             optional local fonts

REPLACING GALLERY IMAGES WITH REAL PHOTOS
1. Copy your photos into assets/images/gallery/ (JPG or WebP, portrait 4:5 works best).
2. In gallery.html, change each src="assets/images/gallery/sample-....jpeg" to your file name.
3. Update the alt text and the data-title text, and remove "(sample image)" and the sample note.
Each gallery item has data-cat="blouses|traditional|dresses|lehenga|kids" for the filters.

PRICE POSTER
Save your original poster as assets/images/price-poster.jpg. It then appears on prices.html
automatically. Until the file exists, the poster section stays hidden.

WHATSAPP ENQUIRY
The booking form opens https://wa.me/919659743786 with the details filled in.
The customer must press Send in WhatsApp to complete the enquiry. To change the number,
edit WA_NUMBER at the top of assets/js/script.js (and the wa.me links in the HTML pages).

NOTES
- Fonts load from Google Fonts when online; offline, system fonts are used.
- Prices are on prices.html and in the index.html preview; edit them there.
