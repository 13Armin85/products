document.addEventListener("DOMContentLoaded", () => {
  const productsContainer = document.getElementById("products-container");
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  let allProducts = [];

  const displayProducts = (productsToDisplay) => {
    if (productsToDisplay.length === 0) {
      productsContainer.innerHTML =
        '<div class="alert alert-warning">هیچ محصولی با این مشخصات یافت نشد.</div>';
      return;
    }

    const productsHTML = productsToDisplay
      .map((product) => {
        const shortDescription =
          product.description.length > 120
            ? product.description.substring(0, 120) + "..."
            : product.description;

        return `
          <div class="col-lg-3 col-md-4 col-sm-6 col-12 mb-4">
            <div class="card h-100 d-flex flex-column">
                <div class="card-header text-truncate">
                    <h5 class="card-title m-0">${product.title}</h5>
                </div>
                <img src="${product.image}" class="card-img-top" alt="${product.title}" style="height: 200px; object-fit: contain; padding: 10px;">
                
                <div class="card-body">
                    <p class="card-text">${shortDescription}</p>
                </div>
                
                <div class="card-footer mt-auto d-flex justify-content-between align-items-center">
                    <small class="text-muted text-truncate" style="max-width: 50%;">
                        <i class="fa fa-tag"></i> ${product.category}
                    </small>
                    <strong class="text-success">
                        <i class="fa fa-dollar"></i> ${product.price}
                    </strong>
                </div>
            </div>
          </div>
        `;
      })
      .join("");

    productsContainer.innerHTML = productsHTML;
  };

  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((products) => {
      allProducts = products;
      displayProducts(allProducts);
    })
    .catch((error) => {
      console.error("خطا در دریافت محصولات:", error);
      productsContainer.innerHTML =
        '<div class="alert alert-danger">متاسفانه در بارگذاری محصولات مشکلی پیش آمد.</div>';
    });

  searchBtn.addEventListener("click", () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredProducts = allProducts.filter((product) =>
      product.title.toLowerCase().includes(searchTerm)
    );
    displayProducts(filteredProducts);
  });
});
