async function searchBooks() {
  const query = document.getElementById("searchInput").value.trim();
  const status = document.getElementById("status");
  const results = document.getElementById("results");
  results.innerHTML = "";
  status.innerText = "🔄 Loading...";

  if (!query) {
    status.innerText = "⚠️ Please enter a book title.";
    return;
  }

  try {
    const googleBooksURL = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=5`;
    const response = await fetch(googleBooksURL);
    const data = await response.json();

    if (!data.items || data.items.length === 0) {
      status.innerText = "❌ No books found.";
      return;
    }

    status.innerText = "";

    for (const item of data.items) {
      const volumeInfo = item.volumeInfo;
      const title = volumeInfo.title || "No Title";
      const authors = volumeInfo.authors?.join(", ") || "Unknown Author";
      const published = volumeInfo.publishedDate || "N/A";
      const isbnObj = (volumeInfo.industryIdentifiers || []).find(id => id.type === "ISBN_13");
      const isbn13 = isbnObj ? isbnObj.identifier : null;

      let price = "Unavailable";
      let computed = "N/A";

      if (isbn13) {
        try {
          const bookRes = await fetch(`https://api.itbook.store/1.0/books/${isbn13}`);
          if (bookRes.ok) {
            const bookData = await bookRes.json();
            price = bookData.price || "N/A";
            const priceNum = parseFloat(price.replace(/[^0-9.]/g, ""));
            computed = priceNum > 50 ? "💸 Expensive" : "📖 Affordable";
          } else {
            price = "Not Found";
          }
        } catch {
          price = "⚠️ Error fetching price";
        }
      }

      results.innerHTML += `
        <div class="card">
          <h2>${title}</h2>
          <p><strong>Author(s):</strong> ${authors}</p>
          <p><strong>Published:</strong> ${published}</p>
          <p><strong>ISBN-13:</strong> ${isbn13 || "Not Available"}</p>
          <p><strong>Price:</strong> ${price}</p>
          <p><strong>Tag:</strong> ${computed}</p>
        </div>
      `;
    }
  } catch (err) {
    console.error(err);
    status.innerText = "❌ Network or API error. Please try again.";
  }
}