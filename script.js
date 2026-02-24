let orders = JSON.parse(localStorage.getItem("orders")) || [];

function saveOrder(){

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let qty = document.getElementById("qty").value;
    let price = document.getElementById("price").value;

    if(name === "" || phone === "" || qty === "" || price === ""){
        alert("Fill all fields");
        return;
    }

    let order = {
        id: Date.now(),
        name: name,
        phone: phone,
        qty: Number(qty),
        price: Number(price)
    };

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    showOrders();

}

function deleteOrder(id){

    orders = orders.filter(order => order.id !== id);

    localStorage.setItem("orders", JSON.stringify(orders));

    showOrders();

}

function showOrders(){

    let output = "";
    let totalKg = 0;
    let totalAmount = 0;

    orders.forEach(function(order){

        let amount = order.qty * order.price;

        output += `
        ${order.name} | ${order.phone} | ${order.qty} kg | ₹${order.price}/kg | ₹${amount}
        <button onclick="deleteOrder(${order.id})">Delete</button>
        <br><br>
        `;

        totalKg += order.qty;
        totalAmount += amount;

    });

    document.getElementById("orders").innerHTML = output;
    document.getElementById("totalKg").innerText = totalKg;
    document.getElementById("totalAmount").innerText = totalAmount;

}

showOrders();