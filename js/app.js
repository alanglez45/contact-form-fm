const form = document.querySelector('.my-form');
const successAlert = document.querySelector('.success-alert');
const inputs = Array.from(document.querySelectorAll('input'));
const divRadios = Array.from(document.querySelectorAll(".field_radio"));
const errorAlerts = Array.from(document.querySelectorAll(".error-msg"));

// inputs
const inputName = document.querySelector('#first_name');
const inputLastName = document.querySelector('#last_name');
const email = document.querySelector('#email');
const radios = Array.from(document.querySelectorAll('input[name="queryType"]'));
const txtArea = document.querySelector("textarea");
const checkbox = document.querySelector('input[type="checkbox"]');
const btnSubmit = document.querySelector('.btn-submit');


const inputsNoRadios = inputs.filter(item => {
    return item.type !== 'radio' && item.type !== 'submit'
});

divRadios.forEach(item => {
    inputsNoRadios.push(item);
});
inputsNoRadios.push(txtArea);


const formValues = {
    firstName: '',
    lastName: '',
    email: '',
    queryType: '',
    message: '',
    consent: '',
}
eventListeners();
function eventListeners() {
    inputName.addEventListener('change', getValues);
    inputLastName.addEventListener('change', getValues);
    email.addEventListener('change', getValues);
    radios.forEach(item => {
        item.addEventListener('change', getValues)
        item.addEventListener('blur', validate)
    });
    txtArea.addEventListener('change', getValues);
    checkbox.addEventListener('change', getValues);
    btnSubmit.addEventListener('click', submitForm);


    // inputName.addEventListener('blur', validate);
    // inputLastName.addEventListener('blur', validate);
    // email.addEventListener('blur', validate);
    // txtArea.addEventListener('blur', validate);
    // checkbox.addEventListener('blur', validate);

}


function submitForm(e) {
    e.preventDefault();
    validate();

    const consent = formValues.consent;
    if (Object.values(formValues).some(item => item === '') || !consent) {
        return;
    }

    successAlert.classList.remove('hide');

    setTimeout(() => {
        form.reset();
        successAlert.classList.add('hide');
    }, 4000);
}

function validate() {
    toggleError(inputsNoRadios[0], errorAlerts[0], inputName.value.length < 1);
    toggleError(inputsNoRadios[1], errorAlerts[1], inputLastName.value.length < 1);
    toggleError(inputsNoRadios[2], errorAlerts[2], email.value.length < 1);

    const selected = radios.some(radio => radio.checked); // boolean
    toggleError(inputsNoRadios[4], errorAlerts[3], !selected);
    toggleError(inputsNoRadios[5], errorAlerts[3], !selected);

    toggleError(inputsNoRadios[6], errorAlerts[4], txtArea.value.length < 1);
    toggleError(inputsNoRadios[3], errorAlerts[5], !checkbox.checked);
}


function toggleError(input, alert, shouldShow) {
    if (shouldShow) {
        alert.classList.remove('hide');
        input.style.border = '1px solid var(--Red)';
    } else {
        alert.classList.add('hide');
        input.style.border = '1px solid var(--green-600-medium)';
    }
}


function getValues(e) {
    // console.log(e.target.name);
    if (e.target.type === 'checkbox') {
        formValues[e.target.name] = e.target.checked;
    } else {
        formValues[e.target.name] = e.target.value;
    }

    // validate();
}


