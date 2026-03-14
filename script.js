// script.js
// Module 4 Assignment — Hello / Goodbye

// массив имён
var names = ["John", "Jane", "Mark", "Mary", "Jason", "Paul", "Jennifer"];

// объект helloSpeaker
var helloSpeaker = {
  speak: function(name) {
    console.log("Hello " + name);
  }
};

// объект byeSpeaker
var byeSpeaker = {
  speak: function(name) {
    console.log("Goodbye " + name);
  }
};

// перебор массива
for (var i = 0; i < names.length; i++) {
  var firstLetter = names[i].charAt(0).toLowerCase();

  if (firstLetter === 'j') {
    byeSpeaker.speak(names[i]);  // если имя начинается с J → Goodbye
  } else {
    helloSpeaker.speak(names[i]); // иначе → Hello
  }
}
