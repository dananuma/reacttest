function searchWord() {

let word = document.getElementById("word").value;

fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word)

.then(response => response.json())

.then(data => {

let meaning = data[0].meanings[0].definitions[0].definition;

document.getElementById("result").innerHTML =
"Meaning: " + meaning;

})

.catch(error => {

document.getElementById("result").innerHTML =
"Word not found";

});

}