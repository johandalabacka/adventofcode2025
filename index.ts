console.log(`Hello, ${process.platform} user!`)

function add(x: number, y: number): number {
  return x + y
}

console.log(`2 + 3 = ${add(2, '3')}`)

let a = { foo: 'bar' }
console.log(a)
