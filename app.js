const products = [
  {
    id: 1,
    image: "./images/products/burger.png",
    title: "Burger1",
    description:
      "Enjoy the crispy chiken fillet in a soft bun with spicy mayo and our signature sauce",
    price: 100,
    category: "Burger",
    rating: 5,
  },
  {
    id: 1,
    image: "./images/products/shawarma.jpg",
    title: "Shawarma1",
    description:
      "Aromatic arabian rice with 6 pacs of hot shots with KFC famous vietnamese sauce",
    price: 200,
    category: "Shawarma",
    rating: 4,
  },
  {
    id: 1,
    image: "./images/products/piz.jpg",
    title: "Pizza1",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 300,
    category: "Pizza",
    rating: 3,
  },
  {
    id: 1,
    image: "./images/products/burger.png",
    title: "Burger2",
    description:
      "Enjoy the crispy chiken fillet in a soft bun with spicy mayo and our signature sauce",
    price: 400,
    category: "Burger",
    rating: 2,
  },
  {
    id: 1,
    image: "./images/products/shawarma.jpg",
    title: "Shawarma2",
    description:
      "Aromatic arabian rice with 6 pacs of hot shots with KFC famous vietnamese sauce",
    price: 500,
    category: "Shawarma",
    rating: 1,
  },
  {
    id: 1,
    image: "./images/products/piz.jpg",
    title: "Pizza2",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 600,
    category: "Pizza",
    rating: 5,
  },
  {
    id: 1,
    image: "./images/products/burger.png",
    title: "Burger3",
    description:
      "Enjoy the crispy chiken fillet in a soft bun with spicy mayo and our signature sauce",
    price: 700,
    category: "Burger",
    rating: 4,
  },
  {
    id: 1,
    image: "./images/products/shawarma.jpg",
    title: "Shawarma3",
    description:
      "Aromatic arabian rice with 6 pacs of hot shots with KFC famous vietnamese sauce",
    price: 800,
    category: "Shawarma",
    rating: 3,
  },
  {
    id: 1,
    image: "./images/products/piz.jpg",
    title: "Pizza3",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 900,
    category: "Pizza",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/burger.jpg",
    title: "Burger4",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 350,
    category: "Burger",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/shawarma.jpg",
    title: "Shawarma4",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 750,
    category: "Shawarma",
    rating: 2,
  },



  {
    id: 1,
    image: "./images/products/pizza.jpg",
    title: "Pizza4",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 800,
    category: "Pizza",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/krunchBurger.png",
    title: "Burger5",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 400,
    category: "Burger",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/shawarma.jpg",
    title: "Shawrma5",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 850,
    category: "Shawarma",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/burger.png",
    title: "Burger6",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 200,
    category: "Burger",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/piz.jpg",
    title: "Pizza5",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 350,
    category: "Pizza",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/pizza.jpg",
    title: "Pizza6",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 650,
    category: "Pizza",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/burger.png",
    title: "Burger7",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 550,
    category: "Burger",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/shawarma.jpg",
    title: "Shawarma6",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 250,
    category: "Shawarma",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/shawarma.jpg",
    title: "Shawarma7",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 150,
    category: "Shawarma",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/piz.jpg",
    title: "Pizza7",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 750,
    category: "Pizza",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/krunchBurger.png",
    title: "Burger8",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 900,
    category: "Burger",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/pizza.jpg",
    title: "Pizza8",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 660,
    category: "Pizza",
    rating: 2,
  },

  {
    id: 1,
    image: "./images/products/shawarma.jpg",
    title: "Shawarma8",
    description: "Crispy zinger with crispy rolled into paratha",
    price: 300,
    category: "Shawarma",
    rating: 2,
  },


 


];


// ******************************************************* //
const categoryFilterEl = document.querySelector("#categoryFilter");
const productRenderEl = document.querySelector("#productsGrid");
const ratingRenderEl = document.querySelector("#ratingFilter");
const filterChipsEl = document.getElementById("filterChips");
const btns = document.getElementById("btns");

let selectedCategory = [];
let selectedRating = "";
let sorting = "";

let currentPage = 1;
const productsPerPage = 8;

const categories = [
  { id: 1, title: "Burger", image: "" },
  { id: 2, title: "Shawarma", image: "" },
  { id: 3, title: "Pizza", image: "" },
]

const categoryTitles = categories.map((category) => category.title)

const getFilterData = (data, selectedCategory, selectedRating) => {

  let filteredProducts = data;

  if (selectedCategory.length) {
    filteredProducts = filteredProducts.filter((product) =>
      selectedCategory.includes(product.category)
    );
  }

  if (selectedRating) {
    filteredProducts = filteredProducts.filter((product) => product.rating >= selectedRating);
  }

  if (sorting === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price)
    //console.log(filteredProducts);
  } else if (sorting === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sorting === "rating-asc") {
    filteredProducts.sort((a, b) => a.rating - b.rating);
  } else if (sorting === "rating-desc") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }


  return filteredProducts;

  //console.log(filteredProducts);
}

document.getElementById("sortBy").addEventListener("change", (e) => {
  sorting = e.target.value;
  console.log(e.target.value);


  productRendering();
});


const onChangeRating = (rating) => {
  selectedRating = rating
  //console.log(rating);


  renderRating();
  productRendering()

}

const getSelectedCategories = (category, isChecked) => {

  if (isChecked) {
    selectedCategory.push(category)
  } else {
    selectedCategory = selectedCategory.filter((cat) => cat !== category)
  }

  //console.log("category =>", category);
  //console.log("isChecked =>", isChecked)
  //console.log("selectedCategory =>", selectedCategory);

  productRendering()
  renderFilterChips()

}

const renderCategories = () => {

  categoryFilterEl.innerHTML = categoryTitles.map((category) => `
    

   <div class="relative flex items-center">
                        <div class="flex items-center h-5">
                            <input 
                            type="checkbox"
                              class="w-4 h-4 rounded cursor-pointer"
                          onchange="getSelectedCategories('${category}', this.checked)"

                              />
                        </div>
                        <label class="ml-3 text-md text-white cursor-pointer font-medium">
                            ${category}
                        </label>
            </div>
    `
  )
    .join("")

}

const productRendering = () => {
  let visibleProducts = getFilterData(
    products,
    selectedCategory,
    selectedRating
  );




  const totalPages = visibleProducts.length / productsPerPage;
  //console.log(totalPages);

  const startIndex = (currentPage - 1) * productsPerPage;
  //console.log(startIndex);

  const endIndex = startIndex + productsPerPage;
  //console.log(endIndex);

  const paginatedProducts = visibleProducts.slice(startIndex, endIndex);
  //console.log(paginatedProducts);




  productRenderEl.innerHTML = paginatedProducts.map((product) => `
  
    <div class="col-span-3">
    <div class=" rounded-2xl shadow-lg bg-[#1B1B1B]">
    <div class="flex flex-col">
    <img
    src="${product.image}"
    alt="${product.title}"
    class="object-cover rounded-t-2xl z-[1] opacity-90 hover:opacity-100 transition-opacity w-full h-[250px]"
    />
    <div class="relative p-3 space-y-2 h-48 text-white">
    <h1 class="font-medium text-2xl">${product.title}</h1>
    <div class="flex items-center gap-2 ">
    <div class="flex justify-start">
    ${Array(5)
      .fill()
      .map(
        (_, i) => `
        <svg
        aria-hidden="true"
        class="w-5 h-5 ${i < product.rating
            ? "text-yellow-400"
            : "text-gray-300"
          }"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                                        </svg>
                                        `
      )
      .join("")}
      </div>
      (${product.rating})
      </div>
      <p class="max-h-24 overflow-auto">${product.description
    }</p>
                        <div class="absolute bottom-2 w-full flex justify-between items-center pr-6">
                        <span class="text-white text-xl">$${product.price
    }</span>
                            <button class="hover:text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" class="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                                </svg>
                                </button>
                                </div>
                                </div>
                </div>
                </div>
                </div>
                `)
    .join("")

  renderPagination(totalPages);

}

// *******************************************************************************
const renderPagination = (totalPages) => {
  let paginationButtons = '';


  if (currentPage >= 1) {
    paginationButtons += `
             <button onclick"changePage(${currentPage - 1})" aria-disabled="false" class="w-9 h-9 flex items-center justify-center rounded-md border hover:text-indigo-500 mr-4.5">
                <span>
                    <svg width="8" height="15" viewBox="0 0 8 15" class="fill-current stroke-current"><path d="M7.12979 1.91389L7.1299 1.914L7.1344 1.90875C7.31476 1.69833 7.31528 1.36878 7.1047 1.15819C7.01062 1.06412 6.86296 1.00488 6.73613 1.00488C6.57736 1.00488 6.4537 1.07206 6.34569 1.18007L6.34564 1.18001L6.34229 1.18358L0.830207 7.06752C0.830152 7.06757 0.830098 7.06763 0.830043 7.06769C0.402311 7.52078 0.406126 8.26524 0.827473 8.73615L0.827439 8.73618L0.829982 8.73889L6.34248 14.6014L6.34243 14.6014L6.34569 14.6047C6.546 14.805 6.88221 14.8491 7.1047 14.6266C7.30447 14.4268 7.34883 14.0918 7.12833 13.8693L1.62078 8.01209C1.55579 7.93114 1.56859 7.82519 1.61408 7.7797L1.61413 7.77975L1.61729 7.77639L7.12979 1.91389Z" stroke-width="0.3"></path></svg>
                </span>
            </button>
    `

  }

  for (let i = 1; i <= totalPages; i++) {

    paginationButtons +=
      `
            <button onclick="changePage(${i})" class="w-9 h-9 rounded-md border hover:border-cyan-500 hover:text-indigo-500 text-indigo-500 mr-5">${i}</button>
        `
    //console.log(i);

  }

  if (currentPage <= totalPages) {
    paginationButtons += `
                <button onclick="changePage(${currentPage + 1})" aria-disabled="false" class="next-btn w-9 h-9 flex items-center justify-center rounded-md border hover:text-indigo-500">
                <span>
                    <svg width="8" height="15" viewBox="0 0 8 15" class="fill-current stroke-current"><path d="M0.870212 13.0861L0.870097 13.086L0.865602 13.0912C0.685237 13.3017 0.684716 13.6312 0.895299 13.8418C0.989374 13.9359 1.13704 13.9951 1.26387 13.9951C1.42264 13.9951 1.5463 13.9279 1.65431 13.8199L1.65436 13.82L1.65771 13.8164L7.16979 7.93248C7.16985 7.93243 7.1699 7.93237 7.16996 7.93231C7.59769 7.47923 7.59387 6.73477 7.17253 6.26385L7.17256 6.26382L7.17002 6.26111L1.65752 0.398611L1.65757 0.398563L1.65431 0.395299C1.454 0.194997 1.11779 0.150934 0.895299 0.373424C0.695526 0.573197 0.651169 0.908167 0.871667 1.13067L6.37922 6.98791C6.4442 7.06886 6.43141 7.17481 6.38592 7.2203L6.38587 7.22025L6.38271 7.22361L0.870212 13.0861Z" stroke-width="0.3"></path></svg>
                </span>
            </button>
    `
  }

  btns.innerHTML = `
    <div class="flex justify-center items-center py-4">
      ${paginationButtons}
    </div>
  `;

};

const changePage = (pageNum) => {
  console.log("page number =>", pageNum);
  console.log("current page =>", currentPage);
  currentPage = pageNum;
  productRendering();
};


const renderRating = () => {

  ratingRenderEl.innerHTML = [5, 4, 3, 2, 1]
    .map(
      (rating) => `
     <div class="flex items-center gap-2 cursor-pointer" onclick="onChangeRating(${rating})">
            <div class="flex justify-start">
                ${Array(5)
          .fill()
          .map(
            (_, i) => `
                    <svg
                        aria-hidden="true"
                        class="w-5 h-5 ${i < rating
                ? "text-yellow-400"
                : "text-gray-300 dark:text-gray-500"
              } ${rating == selectedRating ? "!text-[#ff3d47]" : ""}"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                `
          )
          .join("")}
            </div>
            <p class="text-gray-400">
                ${rating === 5 ? 5.0 : rating.toFixed(1) + " +"}
            </p>
        </div>
    `
    )
    .join("")


}


// **************************************************************************

const renderFilterChips = () => {

  if (!selectedCategory.length && !selectedRating) {
    filterChipsEl.innerHTML = '';

    return;
  }


  let chips = "Filtered By : ";

  // Category Chips
  selectedCategory.forEach(category => {
    chips += `
    <button class="bg-white text-black pt-1 pl-4 pr-4 pb-1 rounded-3xl flex items-center gap-2">
    ${category}
    <i class="fa-solid fa-xmark cursor-pointer" onclick="removeCategoryFilter('${category}')"></i>
    </button>
    `;
  });


  // Clear All
  chips += `
    <button class="bg-white text-black pt-1 pl-4 pr-4 pb-1 rounded-3xl cursor-pointer" onclick="clearAllFilters()">Clear All</button>
  `;

  filterChipsEl.innerHTML = chips;
};

const checkboxes = document.querySelectorAll('#categoryFilter input[type="checkbox"]');

const removeCategoryFilter = (category) => {
  selectedCategory = selectedCategory.filter(cat => cat !== category);

  // Uncheck the checkbox
  const checkboxess = checkboxes;
  checkboxess.forEach(checkbox => {
    if (checkbox.nextElementSibling && checkbox.nextElementSibling.textContent.trim() === category) {
      checkbox.checked = false;
    }

    console.log(checkbox);
  });

  productRendering();
  renderFilterChips();
};



const clearAllFilters = () => {
  selectedCategory = [];
  selectedRating = "";

  // Uncheck all category checkboxes
  const checkboxess = checkboxes;
  checkboxess.forEach(checkbox => checkbox.checked = true);


  renderRating();
  productRendering();
  renderFilterChips();
};



renderRating()
productRendering()
renderCategories()
renderFilterChips()