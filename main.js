document.querySelector('form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const celsiusInput = document.getElementById('floatingInputValue');
    const celsius = parseFloat(celsiusInput.value);
    
    if (isNaN(celsius)) {
        alert('Please enter a valid number');
        return;
    }
    
    const fahrenheit = toFahr(celsius);
    const kelvin = toKel(celsius);
    
    document.getElementById('staticFahr').value = fahrenheit;
    document.getElementById('staticKel').value = kelvin;
});