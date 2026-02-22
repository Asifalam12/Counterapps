let count = 0;

function increse() {
    count++;
    document.getElementById("count").innerText = count;
}

function decres() {
    count--;
    document.getElementById("count").innerText = count;

}

function res() {
    count = 0;
    document.getElementById("count").innerText = count;
}