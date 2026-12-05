const getBookmarks = () => {
  try {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    if (Array.isArray(bookmarks)) {
      const isValid = bookmarks.every((bookmark) => {
        return bookmark.name && bookmark.category && bookmark.url;
      });
      if (!isValid) {
        return [];
      }
      return bookmarks;
    }

    return [];
  } catch (error) {
    console.error("Error parsing bookmarks:", error);
    return [];
  }
};

const mainSection = document.getElementById("main-section");
const formSection = document.getElementById("form-section");
const addBookmarkBtn = document.getElementById("add-bookmark-button");
const closeFormBtn = document.getElementById("close-form-button");

const addBookmarkBtnForm = document.getElementById("add-bookmark-button-form");
const bookmarkListSection = document.getElementById("bookmark-list-section");
const viewCategoryBtn = document.getElementById("view-category-button");
const categoryList = document.getElementById("category-list");

const closeListBtn = document.getElementById("close-list-button");
const deleteBookmarkBtn = document.getElementById("delete-bookmark-button");
const categoryInput = document.getElementById("category-dropdown");

const displayOrCloseForm = () => {
  mainSection.classList.toggle("hidden");
  formSection.classList.toggle("hidden");
};

addBookmarkBtn.addEventListener("click", () => {
  const categoryName = document.querySelector("#form-section .category-name");
  categoryName.innerText = categoryInput.value;
  displayOrCloseForm();
});

closeFormBtn.addEventListener("click", () => {
  displayOrCloseForm();
});

addBookmarkBtnForm.addEventListener("click", () => {
  const bookmarks = getBookmarks();
  const nameInput = document.getElementById("name");
  const urlInput = document.getElementById("url");

  bookmarks.push({
    name: nameInput.value.trim(),
    url: urlInput.value.trim(),
    category: categoryInput.value.trim(),
  });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  nameInput.value = "";
  urlInput.value = "";
  displayOrCloseForm();
});

const displayOrHideCategory = () => {
  mainSection.classList.toggle("hidden");
  bookmarkListSection.classList.toggle("hidden");
};

viewCategoryBtn.addEventListener("click", () => {
  const categoryName = document.querySelector(
    "#bookmark-list-section .category-name",
  );
  categoryName.innerText = categoryInput.value;
  const bookmarks = getBookmarks();

  // Filter bookmarks by the selected category
  const filteredBookmarks = bookmarks.filter(
    (bookmark) => bookmark.category.toLowerCase() === categoryInput.value,
  );

  if (!filteredBookmarks.length) {
    categoryList.innerHTML = "<p>No Bookmarks Found</p>";
  } else {
    categoryList.innerHTML = filteredBookmarks
      .map((bookmark) => {
        return `
        <input type="radio" id="${bookmark.name}" name="bookmark" value="${bookmark.name}">
        <label for="${bookmark.name}">${bookmark.name}<a href="${bookmark.url}" target="_blank" rel="noopener noreferrer">${bookmark.name}</a></label>
      `;
      })
      .join("\n");
  }
  displayOrHideCategory();
});

closeListBtn.addEventListener("click", () => {
  displayOrHideCategory();
});

deleteBookmarkBtn.addEventListener("click", () => {
  const bookmarks = getBookmarks();
  const selectedBookmark = document.querySelector(
    'input[name="bookmark"]:checked',
  );

  if (selectedBookmark) {
    const bookmarkName = selectedBookmark.value;
    const updatedBookmarks = bookmarks.filter(
      (bookmark) =>
        !(
          bookmark.name === bookmarkName &&
          bookmark.category === categoryInput.value
        ),
    );
    localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));

    const filteredBookmarks = updatedBookmarks.filter(
      (bookmark) => bookmark.category.toLowerCase() === categoryInput.value,
    );
    if (!filteredBookmarks.length) {
      categoryList.innerHTML = "<p>No Bookmarks Found</p>";
    } else {
      categoryList.innerHTML = filteredBookmarks
        .map((bookmark) => {
          return `
        <input type="radio" id="${bookmark.name}" name="bookmark" value="${bookmark.name}">
        <label for="${bookmark.name}">${bookmark.name}<a href="${bookmark.url}" target="_blank" rel="noopener noreferrer">${bookmark.name}</a></label>
      `;
        })
        .join("\n");
    }
  } else {
    alert("Please select a bookmark to delete.");
  }
});
