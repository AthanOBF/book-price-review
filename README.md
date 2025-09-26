Book Price Finder

This app searches for books and shows their real-time prices using two different API's (if applicable)

Tools and Stacks
 - HTML + CSS + JavaScript (Vanilla)
 - Fully browser based with no backend needed
 - No hosting or server setup necessary as it works locally

API's used in app
1. Google Books API https://developers.google.com/books/docs/overview
	- Provides book data such as
	 - Title
	 - Author
	 - ISBN which is used to join with the price API

2. IT Bookstore API https://api.itbook.store/
	- Gives price info based on ISBN13
	 - Returns the Price in USD and image & Purchase link

How to Run

1. Download or clone repo
2. open index.html in any brower
3. enter desired book title and press search

(Requires no Install & No Key)

How the Data Join works
- User enters desired search term
- Google Books API returns data or metadata including ISBN13
- THe ISBN is used to query IT Bookstore API for prices
- Result is shown to user with a computed tag based on price

Example of code/app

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
