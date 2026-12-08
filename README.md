# Jeremy's Welding & Handyman

Website for Jeremy's Welding & Handyman in West Jordan, Utah: Home, Services, About and Contact pages.

## Changing the content

All the business details (phone, services, reviews, hours, photos, social links) live in `business.js`. Open it in a text editor, change the text between the quotes, and save. Every page builds itself from that file.

Photos and the logo are in the `img` folder. To use a new photo, put it in `img` and point to it in `business.js`, like `photo: "img/new-photo.jpg"`.

## Getting form messages by email

The contact form doesn't send anything until it's connected:

1. Make a free form at https://formspree.io using the email that should receive messages.
2. Copy its address (it looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it into `formEndpoint` in `business.js`.
