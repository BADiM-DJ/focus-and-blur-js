const loginInputElement = document.querySelector('#login');
const passwordInputElement = document.querySelector('#password');
const submitButtonElement = document.querySelector('button[type="submit"]');

loginInputElement.addEventListener('focus', (e) => {
    console.log("In focus: input login")
})

passwordInputElement.addEventListener('focus', (e) => {
    console.log("In focus: input password")
})

submitButtonElement.addEventListener('focus', (e) => {
    console.log("In focus: button submit")
})


loginInputElement.focus()

setTimeout(() => {
    loginInputElement.blur()
}, 2000)


        /*
        *   focusin / focusout
        */

document.addEventListener('focusin', (event) => {
    console.log('focus event:', event);
})
document.addEventListener('focusout', (event) => {
    console.log('focus event:', event);
})

document.addEventListener('focusin', (event) => {
    if (event.target.matches('#login')) {
        console.log('Input login _IN_ focus');
    }
})
document.addEventListener('focusout', (event) => {
    if (event.target.matches('#login')) {
        console.log('Input login _LOST_ focus')
    }
})
