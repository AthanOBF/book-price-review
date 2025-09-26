Book Price Finder

This is a simple web app that searches for books and displays their real-time pricing using **two public APIs**.

Tools & Stack

- HTML + CSS + JavaScript (Vanilla)
- Fully browser-based (no backend required)
- Works locally — no hosting or server setup needed


APIs Used

1. [Google Books API](https://developers.google.com/books/docs/overview)
- Provides book metadata including:
  - Title
  - Authors
  - ISBN (used to join with price API)

2. [IT Bookstore API](https://api.itbook.store/)
- Provides price info based on ISBN-13
- Returns:
  - Price in USD
  - Image & purchase link



How to Run Locally

1. Download or clone this repo
2. Open `index.html` in any browser
3. Enter a book title and press **Search**
No install, no key required.



How the Data Join Works

- User enters a search term
- Google Books API returns metadata including `isbn13`
- That ISBN is used to query IT Bookstore API for pricing
- Result is shown with a computed tag based on price

Example:

```json
Google Books:
{
  "title": "Clean Code",
  "industryIdentifiers": [
    { "type": "ISBN_13", "identifier": "9780132350884" }
  ]
}
json
Copy code
IT Bookstore:
{
  "price": "$43.99"
}