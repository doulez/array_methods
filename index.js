//Методы массивов
//Задача 1
// function analyzeBookSales(booksArray){
//     return booksArray.reduce((summ,item)=>{
//         return summ + item.price;
//     },0)
// }

//Задача 2
// function analyzeBookSales(booksArray){
    // let mas_cat = [];
    // for(let i = 0; i<booksArray.length; i++){
    //   if(!(mas_cat.includes(booksArray[i].category))){
    //     mas_cat.push(booksArray[i].category);
    //   }
    // }
    // let rez = [];
    // for(let i = 0; i<mas_cat.length; i++){
    //   let count = 0;
    //   for(let j = 0; j<booksArray.length; j++){
    //     if(mas_cat[i] == booksArray[j].category){
    //       count++;
    //     }
    //   }
    //   rez.push({
    //   category:mas_cat[i],
    //   count: count
    // })
    // }
    // return rez;
// }

//Задача 3
// function analyzeBookSales(booksArray){
//   let max_price = booksArray.reduce((acc, item)=>{
//     if(acc<item.price){
//       acc = item.price;
//     }
//     return acc;
//   },0)
//   let obj = booksArray
//   .filter((item)=>item.price == max_price)
//   .map((item)=>({
//       title: item.title,
//       price: item.price
//   }))
//   return obj;
// }
// const books = [
//   { title: "1984", category: "dystopia", price: 350 },
//   { title: "Brave New World", category: "dystopia", price: 400 },
//   { title: "The Great Gatsby", category: "classic", price: 300 },
//   { title: "Dune", category: "sci-fi", price: 450 },
//   { title: "Fahrenheit 451", category: "dystopia", price: 380 },
//   { title: "To Kill a Mockingbird", category: "classic", price: 320 },
//   { title: "Foundation", category: "sci-fi", price: 420 },
// ];

// let result = analyzeBookSales(books);
// console.log(result);

//Задача 4
// Вход:
// const people = [
//   { name: 'Анна', age: 17 },
//   { name: 'Иван', age: 18 },
//   { name: 'Оля', age: 22 }
// ];
// // Выход:
// const result = people.filter((item)=>item.age>=18);
// console.log(result)

//Задача 5
// const arrays = [[1], [2, 3], [4, 5, 6], [], [7, 8]];
// const result = arrays.filter((item)=>{
//   if(item.length >= 2){
//     return item
//   };
// })
// console.log(result)

//Задача 6
// Вход:
// const dates = [
//   new Date('2025-03-15'),
//   new Date('2025-12-01')
// ];
// // Выход:
// const result = dates.map((item)=>{
//   return item.getDate() + "." + (+item.getMonth()+1) + '.' + item.getFullYear()
// });
// console.log(result)

//Задача 7
// Вход:
// const arrays = [
//   [1, 2],
//   [3, 4, 5],
//   [7]
// ];
// // Выход:
// const result = arrays.map((item)=>String(item));
// console.log(result)

//Задача 8 
// function getBooksByGenre(arr,genre){
//   return arr.filter((item)=>{
//     for(let i = 0; i<item.genres.length; i++){
//       if(item.genres[i] == genre){
//         return item;
//       }
//     }
//   }).map((item)=>item.title)
// }
// const books = [
//     {
//         title: "Преступление и наказание",
//         author: "Федор Достоевский",
//         genres: ["Классика", "Психологический роман"],
//         isRead: true
//     },
//     {
//         title: "1984",
//         author: "Джордж Оруэлл",
//         genres: ["Антиутопия", "Научная фантастика"],
//         isRead: false
//     },
//     {
//         title: "Мастер и Маргарита",
//         author: "Михаил Булгаков",
//         genres: ["Классика", "Фэнтези"],
//         isRead: false
//     },
//     {
//         title: "Гарри Поттер и философский камень",
//         author: "Джоан Роулинг",
//         genres: ["Фэнтези", "Приключения"],
//         isRead: false
//     },
//     {
//         title: "Три товарища",
//         author: "Эрих Мария Ремарк",
//         genres: ["Классика", "Роман"],
//         isRead: false
//     }
// ];

// const result = getBooksByGenre(books,"Классика")
// console.log(result)

//Задача 9
// const people = [
//   { name: 'Анна', age: 17 },
//   { name: 'Иван', age: 22 },
//   { name: 'Оля', age: 30 }
// ];
// // Выход:
// const result = people
// .filter((item)=>item.age>=18)
// .map((item)=>{
//     return item.name.toUpperCase();
// })
// console.log(result)

//Задача 10
// function groupSumBy(item, groupKey, valueKey){
//   return item.reduce((sum, itemss)=>{
//     if(!sum[itemss[groupKey]]){
//       sum[itemss[groupKey]] = 0;
//     }
//     sum[itemss[groupKey]]+=itemss[valueKey];

//     return sum;
//   },{})
// }
// const items = [
//   { dept: 'it', amount: 100 },
//   { dept: 'sales', amount: 40 },
//   { dept: 'it', amount: 60 },
//   { dept: 'hr', amount: 20 }
// ];
// const groupKey = 'dept';
// const valueKey = 'amount';
// // Вызов:
// const result = groupSumBy(items, groupKey, valueKey);
// console.log(result)

//Задача 11
// const students = [
//   { name: 'Аня', grades: [5, 4, 5] },
//   { name: 'Иван', grades: [3, 4, 3] },
//   { name: 'Оля', grades: [4, 4, 4] }
// ];
// // Выход:
// const result = students.reduce((sum,item)=>{
//   let rez = {
//     name: item.name,
//     total: 0
//   }
//   for(let i = 0; i<item.grades.length; i++){
//     rez.total += item.grades[i]
//   }
//   rez.total/=item.grades.length;
//   sum.push(rez)
//   return sum
// }, [])
// .filter((item)=>item.total>=4)
// .map((item)=>item.name)
// console.log(result)

//Задача 12
// const posts = [
//   { title: 'JS Basics', tags: ['js', 'frontend'] },
//   { title: 'React Hooks', tags: ['react', 'js'] },
//   { title: 'CSS Grid', tags: ['css', 'frontend'] }
// ];
// // Выход:
// const result = posts.reduce((sum, item)=>{
//   for(let i = 0; i<item.tags.length; i++){
//       if(!sum[item.tags[i]]){
//         sum[item.tags[i]] = 0;
//       }
//       sum[item.tags[i]]+=1;
//     }
//       return sum;
//   },{})
// console.log(result)

//Задача 13
// Вход:
// const movies = [
//   { title: 'Фильм A', rating: 7.5, year: 2020 },
//   { title: 'Фильм B', rating: 8.3, year: 2022 },
//   { title: 'Фильм C', rating: 8.1, year: 2019 }
// ];

// // Выход:
// const result = movies
// .filter((item)=>item.rating>=8)
// .sort((a,b)=>b.rating-a.rating)
// .map((item)=>item.title)
// console.log(result)

//Задача 14
// Вход:
// const users = [
//   { name: 'Анна', email: 'anna@mail.com', role: 'user' },
//   { name: 'Иван', email: 'ivan@mail.com', role: 'admin' },
//   { name: 'Оля', email: 'olya@mail.com', role: 'admin' }
// ];
// // Выход:
// const result = users
// .filter((item)=>item.role=="admin")
// .map((item)=>item.email)
// console.log(result)

//Задача 15
// function groupById(arr){
//   let rez = {}
//   for(let i = 0; i<arr.length; i++){
//     rez[arr[i].id] = arr[i];
//   }
//   return rez;
// }
// let users = [
//   {id: 'john', name: "John Smith", age: 20},
//   {id: 'ann', name: "Ann Smith", age: 24},
//   {id: 'pete', name: "Pete Peterson", age: 31},
// ];
// let usersById = groupById(users);
// console.log(usersById)

//Задача 16
// const products = [
//   { title: 'A', price: 90, active: true },
//   { title: 'B', price: 340, active: true },
//   { title: 'C', price: 210, active: false },
//   { title: 'D', price: 500, active: true },
//   { title: 'E', price: 120, active: true }
// ];
// // Выход:
// const result = products
// .sort((a,b)=>b.price-a.price)
// .reduce((sum,item)=>{
//   if(sum.length < 3){
//     sum.push(item.title)
//   }
//   return sum
// },[])
// console.log(result)

//Задача 17 
// function routeTotals(routes, minSegments){
//     return routes
//     .filter((item)=>item.segments.length >= minSegments)
//     .reduce((sum,item)=>{
//         let rez = {
//             id: item.id,
//             total: 0,
//         }
//         for(let i = 0; i<item.segments.length; i++){
//             for(let key in item.segments[i])
//             rez.total+=item.segments[i][key];
//         }
//         sum.push(rez);
//         return sum
//     },[])
// }
// const routes = [
//   { id: 'r1', segments: [{ distance: 10 }, { distance: 15 }] },
//   { id: 'r2', segments: [{ distance: 5 }] },
//   { id: 'r3', segments: [{ distance: 7 }, { distance: 8 }, { distance: 10 }] }
// ];
// const minSegments = 2;
// // Вызов:
// const result = routeTotals(routes, minSegments);
// console.log(result)

//Задача 18
// function allLowStockAreExpensive(inventory, lowStockThreshold, minPrice){
//     let rez = inventory.map((item)=>{
//             if((item.stock<lowStockThreshold && item.price>minPrice)){
//                 return true;
//             }
//         return false
//     })
//     if(rez.includes(false)){
//         return false;
//     }
//     return true;
// }
// const inventory = [
//   { name: 'A', stock: 3,  price: 120 },
//   { name: 'B', stock: 10, price: 50 },
//   { name: 'C', stock: 2,  price: 90 }
// ];
// const lowStockThreshold = 5;
// const minPrice = 100;
// // Вызов:
// const result = allLowStockAreExpensive(inventory, lowStockThreshold, minPrice);
// console.log(result)

//Задача 19
// function balanceByType(tx, typeKey, amountKey){
//     let rez = tx.reduce((sum,item)=>{
//         let value = Object.values(item[typeKey])
//         value = value.join("");
//         if(!sum[value]){
//             sum[value] = 0;
//         }
//         sum[value]+=item[amountKey];    
//         return sum
//     },{})
//     let rez_key = Object.keys(rez);
//     if(rez_key.includes('income', 'expense')){
//         rez.total = rez.income - rez.expense;
//     }else{
//         rez.total = 0;
//     }
//     return rez;
// }
// Вход:
// const tx = [
//   { type: 'income', amount: 1000 },
//   { type: 'expense', amount: 300 },
//   { type: 'expense', amount: 200 },
//   { type: 'income', amount: 500 }
// ];
// const typeKey = 'type';
// const amountKey = 'amount';
// // Вызов:
// const result = balanceByType(tx, typeKey, amountKey);
// console.log(result)