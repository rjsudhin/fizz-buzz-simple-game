const userInput = document.querySelector('#userinput')
const checkingBtn = document.querySelector('#checking-btn')
const from = document.querySelector('form')
const output = document.querySelector('.output')
let list = document.createElement('ol')


// button clicks
checkingBtn.addEventListener('click', (e) => {
  gameBegins()
  // stop the form submisson
  e.preventDefault()
})

// game starting
function gameBegins() {
  let inputResult = checkingUserInput()
  checkingFizzBuzz(inputResult)
}

// checking the fizz buzz and fizzbuzz
function checkingFizzBuzz(num) {
  // removed previous contents
  list.innerHTML = ''
  list.classList.add('list-container')
  for (let i = 1; i <= num; i++) {
    // list element creation
    let li = document.createElement('li')
    if (i % 3 == 0 && i % 5 == 0) {
      li.textContent = i + ' Fizz Buzz'
    } else if (i % 5 == 0) {
      li.textContent = i + ' Buzz'
    } else if (i % 3 == 0) {
      li.textContent = i + ' Fizz'
    } else {
      li.textContent = i
    }
    list.appendChild(li)
  }
  output.appendChild(list)
  resetAgain()
}

function resetAgain() {
  userInput.value = ''
  userInput.focus()
}


// checking the user input value 
function checkingUserInput() {
  if (userInput.value != '') {
    let num = +userInput.value
    if (num < 20) {
      console.log('we get a limit')
      if (userInput.classList.contains('wrong')) {
        userInput.classList.remove('wrong')
      }
      userInput.classList.add('write')
      return num

    } else {
      userInput.classList.add('wrong')
    }
  }

}