import Dog from "./Dog"
import input from "./utils"

const my_dog = new Dog("barky", "rock", 2)

my_dog.bark_greet()
const answer = await input("How are you today woof?")
console.log("Nice!", answer)