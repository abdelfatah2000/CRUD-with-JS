const productTitle = document.getElementById("productTitle");
const productPrice = document.getElementById("productPrice");
const productDesc = document.getElementById("productDesc");
const productCategory = document.getElementById("productCategory");
const productList = document.getElementById("productList");
const productImg = document.getElementById("productImg");
const addBtn = document.getElementById("addBtn");
const editBtn = document.getElementById("editBtn");
const productIdElement = document.getElementById("productId");

const productArray = JSON.parse(localStorage.getItem("products")) || [];

let id =
  productArray.length > 0 ? Math.max(...productArray.map((p) => p.id)) + 1 : 1;

displayProducts();

function clearForm() {
  productTitle.value = null;
  productPrice.value = null;
  productDesc.value = null;
  productCategory.value = null;
  productImg.value = null;
}

function saveToLocalStorage() {
  localStorage.setItem("products", JSON.stringify(productArray));
}

function displayProducts() {
  let productsHtml = "";
  for (let product of productArray) {
    productsHtml += `<div class="col-12 col-md-4 mb-4">
          <div class="card position-relative shadow-sm border-0 h-100" style="overflow: hidden; border-radius: 12px;">
            <span
              class="rounded-pill position-absolute top-0 start-0 m-3 category-badge"
            >
              ${product.category}
            </span>

            <img
              src="${product.image}"
              class="card-img-top"
              alt="${product.title}"
            />

            <div
              class="card-body d-flex flex-column justify-content-between p-3"
            >
              <div>
                <h4 class="card-title h5 fw-bold text-dark mb-2">
                  ${product.title}
                </h4>

                <p class="card-text text-muted small mb-3 product-description">
                  ${product.desc}
                </p>
              </div>

              <div class="mt-2">
                <div class="d-flex flex-column mb-3">
                  <span class="text-muted text-uppercase tracking-wider visual-label" style="font-size: 9px; font-weight: 700; color: #94a3b8 !important;">Price</span>
                  <span class="fs-4 fw-bold text-dark product-price" style="letter-spacing: -0.02em; line-height: 1;">$${product.price}</span>
                </div>

                <div class="d-flex gap-2">
                  <button 
                    class="btn btn-outline-dark btn-sm rounded-pill flex-grow-1 py-2 fw-semibold" 
                    style="font-size: 13px;"
                    onclick="prepareUpdateProduct(${product.id})"
                  >
                    Update
                  </button>
                  <button 
                    class="btn btn-danger btn-sm rounded-pill flex-grow-1 py-2 fw-semibold" 
                    style="font-size: 13px;"
                    onclick="deleteProduct(${product.id})"
                  >
                    Delete
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>`;
  }
  productList.innerHTML = productsHtml;
}

function addProduct() {
  if (!validation()) {
    return;
  }
  const imgPath = "images/" + productImg.files[0].name;
  const product = {
    id,
    title: productTitle.value,
    price: productPrice.value,
    desc: productDesc.value,
    category: productCategory.value,
    image: imgPath,
  };
  id++;
  productArray.push(product);
  saveToLocalStorage();
  clearForm();
  displayProducts();
}

function prepareUpdateProduct(productId) {
  const product = productArray.find((product) => product.id === productId);
  productIdElement.value = product.id;
  productTitle.value = product.title;
  productPrice.value = product.price;
  productDesc.value = product.desc;
  productCategory.value = product.category;

  addBtn.classList.replace("d-block", "d-none");
  editBtn.classList.replace("d-none", "d-block");
}

function updateProduct() {
  if (!validation(true)) {
    return;
  }

  const currentId = Number(productIdElement.value);
  const product = productArray.find((product) => product.id === currentId);

  if (product) {
    product.title = productTitle.value;
    product.price = productPrice.value;
    product.desc = productDesc.value;
    product.category = productCategory.value;

    if (productImg.files.length > 0) {
      product.image = "images/" + productImg.files[0].name;
    }

    saveToLocalStorage();
    clearForm();
    displayProducts();

    addBtn.classList.replace("d-none", "d-block");
    editBtn.classList.replace("d-block", "d-none");
  }
}

function deleteProduct(productId) {
  const index = productArray.findIndex((product) => product.id === productId);
  if (index !== -1) {
    productArray.splice(index, 1);
    saveToLocalStorage();
    displayProducts();
  }
}

function validation(isEdit = false) {
  let isValid = true;
  if (!productTitle.value) {
    productTitle.classList.add("is-invalid");
    isValid = false;
  } else {
    productTitle.classList.remove("is-invalid");
  }
  if (!productPrice.value) {
    productPrice.classList.add("is-invalid");
    isValid = false;
  } else {
    productPrice.classList.remove("is-invalid");
  }
  if (!productDesc.value) {
    productDesc.classList.add("is-invalid");
    isValid = false;
  } else {
    productDesc.classList.remove("is-invalid");
  }
  if (!productCategory.value) {
    productCategory.classList.add("is-invalid");
    isValid = false;
  } else {
    productCategory.classList.remove("is-invalid");
  }

  if (!isEdit && !productImg.files.length) {
    productImg.classList.add("is-invalid");
    isValid = false;
  } else {
    productImg.classList.remove("is-invalid"); // Added to clear the error state
  }
  return isValid;
}
