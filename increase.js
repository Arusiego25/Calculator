let count = 8;

function increase() {
    count++;
    document.getElementById("count").textContent = count;
}

// function decrease() {
//     if (count > 0) {
//         count--;
//         document.getElementById("count").textContent = count;
//     }
// }``

function decrease() {
    count--;
    document.getElementById("count").textContent = count;
}