
const log = console.log.bind()
let array = [1,2,3,4,5,6,7,8]
let phones = [
    {
        brand: "Samsung",
        model: "S26",
        price: 65000
    },
    {
        brand: "Apple",
        model: "Iphone 11",
        price: 15000
    },
    {
        brand: "realme",
        model: "GT 8 PRO",
        price: 60000
    }
]

let cars = [
    {
        brand: "Mercedes",
        model: "S500",
        year: 2026,
        color: "Black"
    },
    {
        brand: "LADA",
        model: "Priora-2",
        year: 2013,
        color: "White"
    },
    {
        brand: "ЗАЗ",
        model: "965",
        year: 1980,
        color: "Pink"
    }
]
for(let i = 0; i < phones.length; i++){
    cars[i].year = 2026
    cars[i].nomer = "O006OO06"
    cars[i].price = cars[i].year / 2
    log(cars[i])
}
cars.push({
    brand: "lada",
    model: "Priora-1",
    year: 2011,
    color: "White"
})
log(cars)
for(let i = cars.length - 1; i >= 0; i--){
    log(cars[i])
}

// let count = 0
// for (let i = 0; i < 10; i++){
//     count+=3
//     log(count)
// }
let array1 = [1,2,3]

for(const element of array1){
    log(element)
}
let cifra = 6
if (cifra == 6 || cifra == 7|| cifra == 9){
    for(let i = 0; i <= 10; i++ ){
        log(i)
    }
}
