export default class Dog {
    public name
    constructor(public f_name: string, public l_name: string, public age: number) {
        this.name = {
            f_name,
            l_name
        }
    }
    bark_greet() {
        console.log(`Woof! I am ${this.f_name} ${this.l_name}, and I am Woof! ${this.age} years old! Woof Woof!`)
    }
}