const input = document.getElementById("userInput");
const output = document.getElementById("liveOutput");




input.addEventListener("keyup", () => {

          output.textContent = input.value

})