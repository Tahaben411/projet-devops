function greet(name) { 
  return `Hello, ${name}!`; 
} 

// Bug volontaire : Erreur de syntaxe sur la ligne suivante
console.log(greet("World"); 

module.exports = greet;
