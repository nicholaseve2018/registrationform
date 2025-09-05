function setError(element, show) {
    const errorDiv = document.getElementById(element.id + 'Error');
    if (show) {
        errorDiv.style.display = 'block';
        element.classList.add('error-input');
    } else {
        errorDiv.style.display = 'none';
        element.classList.remove('error-input');
    }
}

document.getElementById('myForm').addEventListener('submit', function (e) {
    e.preventDefault();

    let isValid = true;

    const firstNameEl = document.getElementById('firstName');
    const lastNameEl = document.getElementById('lastName');
    const technologyEl = document.getElementById('technology');
    const contactNoEl = document.getElementById('contactNo');
    const emailEl = document.getElementById('email');

    const firstName = firstNameEl.value.trim();
    const lastName = lastNameEl.value.trim();
    const technology = technologyEl.value.trim();
    const contactNo = contactNoEl.value.trim();
    const email = emailEl.value.trim();

    
    const phonePattern = /^09\d{9}$/;

    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

   
    if (firstName === '') {
        setError(firstNameEl, true);
        isValid = false;
    } else {
        setError(firstNameEl, false);
    }

   
    if (lastName === '') {
        setError(lastNameEl, true);
        isValid = false;
    } else {
        setError(lastNameEl, false);
    }

    
    if (technology === '') {
        setError(technologyEl, true);
        isValid = false;
    } else {
        setError(technologyEl, false);
    }

    
    if (contactNo === '' || !phonePattern.test(contactNo)) {
        setError(contactNoEl, true);
        isValid = false;
    } else {
        setError(contactNoEl, false);
    }

    
    if (email === '' || !emailPattern.test(email)) {
        setError(emailEl, true);
        isValid = false;
    } else {
        setError(emailEl, false);
    }

    
    if (isValid) {
        alert("Form submitted successfully!");
        this.reset();
    }
});
