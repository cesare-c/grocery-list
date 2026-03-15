// ****** SELECT ITEMS **********

const alert = document.querySelector('.alert');
const form = document.querySelector('.grocery-form');
const grocery = document.getElementById('grocery');
const submitBtn = document.querySelector('.submit-btn');
const container = document.querySelector('.grocery-container');
const list = document.querySelector('.grocery-list');
const clearBtn = document.querySelector('.clear-btn');

// -------------edit options-------------
let editElement;
let editFlag = false;
let editID = "";

// ************ Event LISTENERS **********

// ------------- submit form
form.addEventListener('submit', addItem);

// ------------- clear items
clearBtn.addEventListener('click', clearItems);

const deleteBtn = document.querySelector('.delete-btn');
// console.log(deleteBtn);

// ------------- load items
window.addEventListener('DOMContentLoaded', setupItems);


// ************* FUNCTIONS **********

function addItem(e) {
    e.preventDefault();
    // console.log(grocery.value); // value of the input field
    const value = grocery.value;
    const id = new Date().getTime().toString();
    // console.log(id); // 1773400665743 unique id for each item

    if (value && !editFlag) {
        // value !== '' && editFlag === false
        // console.log("add item to the list");
        createListItem(id, value);
        // ----------display alert
        displayAlert("item added to the list", "success");
        // ----------show container
        container.classList.add('show-container');
        // ----------add to local storage
        addToLocalStorage(id, value);

        // ----------set back to default
        grocery.value = "";

    } else if (value && editFlag) {
        // value !== '' && editFlag === true
        // console.log("editing");
        editElement.innerHTML = value; // change the title of the item to the new value
        displayAlert("value changed", "success");
        // -----------edit local storage
        editLocalStorage(editID, value);
        setBackToDefault();
    } else {
        // console.log("empty value");
        displayAlert("plese enter value", "danger");


    }
}
// ----------- clear items
function clearItems() {
    const items = document.querySelectorAll('.grocery-item');
    if (items.length > 0) {
        items.forEach(function (item) {
            list.removeChild(item);
        });
    }
    container.classList.remove('show-container'); // hide container when we don't have any items
    displayAlert("empty list", "danger"); // display alert when list is cleared
    setBackToDefault();
    localStorage.removeItem('list'); // clear local storage when list is cleared
}

// ----------- delete function
function deleteItem(e) {
    // console.log("item deleted");
    const element = e.currentTarget.parentElement.parentElement; // get the parent element of the delete button
    const id = element.dataset.id;
    list.removeChild(element); // remove the parent element from the list
    if (list.children.length === 0) {
        container.classList.remove('show-container'); // hide container when we don't have any items
    }
    displayAlert("item removed", "danger"); // display alert when item is removed
    setBackToDefault(); // set back to default after deleting an item

    // remove from local storage
    removeFromLocalStorage(id);
}

// ----------- edit function
function editItem(e) {
    // console.log("item edited");
    const element = e.currentTarget.parentElement.parentElement; // get the parent element of the edit button
    // set edit item
    editElement = e.currentTarget.parentElement.previousElementSibling; // get the previous sibling of the edit button which is the title of the item
    // set form value
    grocery.value = editElement.innerHTML; // set the value of the input field to the title of the item
    editFlag = true;
    editID = element.dataset.id;
    submitBtn.textContent = "edit"; // change the text of the submit button to edit
}

// ----------- dispaly alert 
function displayAlert(text, action) {
    alert.textContent = text;
    alert.classList.add(`alert-${action}`);
    // remove alert
    setTimeout(function () {
        alert.textContent = "";
        alert.classList.remove(`alert-${action}`);
    }, 1000);
}

// ------- set back to default
function setBackToDefault() {
    //   console.log("set back to default");
    grocery.value = "";
    editFlag = false;
    editID = "";
    submitBtn.textContent = "submit";
}


// *********** LOCAL STORAGE **********

function addToLocalStorage(id, value) {
    // implementation for adding to local storage
    // console.log("added to local storage");
    const grocery = { id, value };
    // console.log(grocery);
    let items = getLocalStorage();
    console.log(items);

    items.push(grocery);
    localStorage.setItem("list", JSON.stringify(items));
}

function removeFromLocalStorage(id) {
    // implementation for removing from local storage
    // console.log("removed from local storage");
    let items = getLocalStorage();
    items = items.filter(function (item) {
        if (item.id !== id) {
            return item;
        }
    })
    localStorage.setItem("list", JSON.stringify(items));
}

function editLocalStorage(id, value) {
    // implementation for editing local storage
    // console.log("edited local storage");
    let items = getLocalStorage();

    items = items.map(function (item) {
        if (item.id === id) {
            item.value = value;
        }
        return item;
    });
    localStorage.setItem("list", JSON.stringify(items));
}

function getLocalStorage() {
    // implementation for getting from local storage
    return localStorage.getItem("list") ? JSON.parse(localStorage.getItem("list")) : [];
}


// ----------local storage API
// 1. setItem - to set item in local storage
// 2. getItem - to get item from local storage
// 3. removeItem - to remove item from local storage
// 4. clear - to clear all items from local storage
// save as string in local storage

// localStorage.setItem('orange', JSON.stringify(['item1', 'item2', 'item3'])); // set item in local storage
// const oranges = JSON.parse(localStorage.getItem('orange')); 
// console.log(oranges); // get item from local storage and parse it to an array
// localStorage.removeItem('orange'); // remove item from local storage


// *********** SETUP ITEMS **********

function setupItems() {
    let items = getLocalStorage();
    if (items.length > 0) {
        items.forEach(function (item) {
            createListItem(item.id, item.value);
        });
        container.classList.add('show-container');
    }
}

function createListItem(id, value) {

    const element = document.createElement('article');
    // ----------add class
    element.classList.add('grocery-item');
    // ----------add id
    const attr = document.createAttribute('data-id');
    attr.value = id;
    element.setAttributeNode(attr);
    element.innerHTML = `<p class="title">${value}</p>
        <div class="btn-container">
          <button type="button" class="edit-btn">
            <i class="fas fa-edit"></i>
          </button>
          <button type="button" class="delete-btn">
            <i class="fas fa-trash"></i>
          </button>
        </div>`;

    const deleteBtn = element.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', deleteItem);
    const editBtn = element.querySelector('.edit-btn');
    editBtn.addEventListener('click', editItem);

    // ----------append child
    list.appendChild(element); 
}
