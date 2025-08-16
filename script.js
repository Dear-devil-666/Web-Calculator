function appendValue(val) {
    document.getElementById('display').value += val;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function calculate() {
    let result = '';
    try {
        result = eval(document.getElementById('display').value);
    } catch (e) {
        result = 'Error';
    }
    document.getElementById('display').value = result;
}
function deleteLast() {
    let display = document.getElementById('display');
    display.value = display.value.slice(0, -1);
}
