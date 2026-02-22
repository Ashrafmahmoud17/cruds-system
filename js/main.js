let title = document.getElementById("title");
let price = document.getElementById("price");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");





// calculate the total price of all items in the cart

function getTotal() {
    if (price.value != "") {
        let result = (+price.value + +ads.value + +tax.value) - +discount.value;

        total.innerHTML = result;
    } else {
        total.innerHTML = "";
    }
}
// calculate the total price of all items in the cart


// create a new item and add it to the cart
let pro_arr;
if (localStorage.getItem("pro_arr") != null) {
    pro_arr = JSON.parse(localStorage.getItem("pro_arr"));
}else {
    pro_arr = [];
}


submit.onclick = function () {
    let newItem = {
        title: title.value,
        price: price.value,
        tax: tax.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value,
    }
    if (newItem.count > 1) {
        for (let i = 0; i < newItem.count; i++) {
            pro_arr.push(newItem);
        }
    } else {
        pro_arr.push(newItem);
    }
    
    localStorage.setItem("pro_arr", JSON.stringify(pro_arr));
    console.log(pro_arr);
    
    clearData();
    showData();
}
showData();

// create a new item and add it to the cart




// save the cart to local storage
// save the cart to local storage




// clear the input
let clearData = function () {
    title.value = "";
    price.value = "";
    tax.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
    search.value = "";
}
// clear the input

// show data in the table
function showData() {
    let table = "";
    for (let i = 0; i < pro_arr.length; i++) {
        table += `
        <tr>
            <td>${pro_arr[i].title}</td>
            <td>${pro_arr[i].price}</td>
            <td>${pro_arr[i].tax}</td>
            <td>${pro_arr[i].ads}</td>
            <td>${pro_arr[i].discount}</td>
            <td>${pro_arr[i].total}</td>
            <td>${pro_arr[i].category}</td>
            <td><button class="update-btn" onclick="updateItem(${i})">Update</button></td>
            <td><button class="delete-btn" onclick="deleteItem(${i})">Delete</button></td>
        </tr>`;
    }

    document.getElementById("tbody").innerHTML = table;
        localStorage.setItem("pro_arr", JSON.stringify(pro_arr));
}
// show data in the table


// count
// count




// delete item
function deleteItem(i) {
    pro_arr.splice(i, 1);
    localStorage.setItem("pro_arr", JSON.stringify(pro_arr));
    showData();
}


// delete item





// update item
function updateItem(i) {
    title.value = pro_arr[i].title;
    price.value = pro_arr[i].price;
    tax.value = pro_arr[i].tax;
    ads.value = pro_arr[i].ads;
    discount.value = pro_arr[i].discount;
    
    getTotal();
    count.value = pro_arr[i].count;
    category.value = pro_arr[i].category;
    submit.innerHTML = "Update";
    deleteItem(i);
    showData();
}
// update item










let search_mode = "title";
function getSearchMode(id) {
    if (id === "title") {
        search_mode = "title";
        searchByTitle();
        
        
    } else {
        search_mode = "category";
        searchByCategory();
    }
        search.placeholder = "search by " + search_mode;
        search.focus();
        

}
// search item
search = document.getElementById("search");
function searchByTitle() {
    let table = "";
    for (let i = 0; i < pro_arr.length; i++) {
        if (pro_arr[i].title.toLowerCase().includes(search.value.toLowerCase())) {
            table += `
            <tr>
                <td>${pro_arr[i].title}</td>
                <td>${pro_arr[i].price}</td>
                <td>${pro_arr[i].tax}</td>
                <td>${pro_arr[i].ads}</td>
                <td>${pro_arr[i].discount}</td>
                <td>${pro_arr[i].total}</td>
                <td>${pro_arr[i].category}</td>
                <td><button class="update-btn" onclick="updateItem(${i})">Update</button></td>
                <td><button class="delete-btn" onclick="deleteItem(${i})">Delete</button></td>
            </tr>`;
        }   
    }
    

    document.getElementById("tbody").innerHTML = table;
}


function searchByCategory() {
    let table = ""; 
    for (let i = 0; i < pro_arr.length; i++) {
        if (pro_arr[i].category.toLowerCase().includes(search.value.toLowerCase())) {
            
            table += `  
            <tr>
                <td>${pro_arr[i].title}</td>
                <td>${pro_arr[i].price}</td>
                <td>${pro_arr[i].tax}</td>
                <td>${pro_arr[i].ads}</td>
                <td>${pro_arr[i].discount}</td>
                <td>${pro_arr[i].total}</td>
                <td>${pro_arr[i].category}</td>
                <td><button class="update-btn" onclick="updateItem(${i})">Update</button></td>
                <td><button class="delete-btn" onclick="deleteItem(${i})">Delete</button></td>
            </tr>`;
        }
    }

    document.getElementById("tbody").innerHTML = table;
}

// clear data after search
function clearSearch() {
    search.value = "";
    showData();
}


// search item


// on raload clear data
window.onload = function () {
    clearData();
}














// clean data
// clean data