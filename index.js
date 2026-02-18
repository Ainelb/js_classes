// Task 1:

// class Auto {

//     constructor(money, repair_state) {
//         this.money = money;           
//         this.repair_state = repair_state;
//     }

//     number_of_repairs(repair_cost) {
//         if (repair_cost <= 0) {
//             return 0;
//         }

//         return Math.floor(this.money / repair_cost);
//     }
// }

// const car = new Auto(150000, "нужен ремонт");

// const repair_cost = 25000;
// const repairs = car.number_of_repairs(repair_cost);

// console.log(`машину можно отремонтировать ${repairs} раз`);


// Task 2:

// class Building {

//     constructor(height, width, length, floors, parking) {
//         this.height = height;           
//         this.width = width;             
//         this.length = length;           
//         this.floors = floors;           
//         this.parking = parking; 
//     }


//     getArea() {
//         return this.width * this.length * this.floors;
//     }

  
//     addFloor() {
//         this.floors += 1;
//         console.log("Добавлен этаж. Теперь этажей:", this.floors);
//     }


//     removeFloor() {
//         if (this.floors > 1) {
//             this.floors -= 1;
//             console.log("Этаж убран. Теперь этажей:", this.floors);

//         } else {
//             console.log("Нельзя убрать последний этаж");
//         }
//     }
// }



// const house = new Building(30, 10, 12, 3, true);

// console.log("Площадь здания:", house.getArea());

// house.addFloor();
// house.addFloor();

// house.removeFloor();

// console.log("Площадь после изменений:", house.getArea());




