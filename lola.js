

const ps = require("prompt-sync");
const prompt = ps();
let choise;

do {
console.log("Мой набор утилит");
console.log ("1. Конвертер температуры");
console.log ("2. Индекс массы тела");
console.log ("3. День недели по номеру");
console.log ("4. Калькулятор");
console.log ("5. Возраст собак");
console.loh("6. Конвертер длины");
console.log ("7. Выход из програмы");
choise = Number (prompt("Выберите номер утилиты от 1 до 6 "));

switch(choise){
    case 1:
const  Temperature = Number(prompt("Введите температуру "));
const  Edinica = prompt("Введите единицу измерения C или F ");
if(Edinica === "C"){
    const F  = (Temperature * 9/5) + 32;
    console.log(`Температура в Фаренгейтах: ${F}`);
}
else if (Edinica === "F"){
    const C = (Temperature - 32) * 5/9;
    console.log(`Температура в Цельсиях: ${C}`);
}
else {
    console.log("Неизвестная единица измерения");
}
break;
case 2:
const Ves = Number(prompt("Введите ваш вес в кг "));
const Rost = Number(prompt("Введите ваш рост в м "));
const Otvet = Ves / (Rost * Rost);
if (Otvet < 18.5){
    console.log("Недостаточный вес");
}                   
else if (Otvet >= 18.5 && Otvet < 24.9){
    console.log("Нормальный вес");
}
else if (Otvet >= 25 && Otvet < 29.9){
    console.log("Избыточный вес");
}
else {
    console.log("Ожирение");
}
break;
 case 3:
    const num = Number(prompt("Введите число от 1 до 7 "));
switch (num) {
    case 1:
        console.log("Понедельник");             
break;
    case 2:
        console.log("Вторник");             
break;
    case 3:
        console.log("Среда");             
break;
    case 4:
        console.log("Четверг");             
break;
    case 5:     
        console.log("Пятница");             
break;
    case 6:
        console.log("Суббота");             
break;
    case 7:
        console.log("Воскресенье");             
break;
default:
    console.log("неправильное число");             
break;

}
case 4:
    const num1 = Number(prompt("Первое число "));
const num2 = Number(prompt("Второе число "));
let Simvol = prompt("введите символ + - * / ** % koren ");
switch (Simvol) {
case "+":
        console.log(num1 + num2);
        break;
case "-":
        console.log(num1 - num2);
        break;  
case "*":
        console.log(num1 * num2);
        break;
case "/":
        console.log(num1 / num2);
        break;      
case "**":
        console.log(num1 ** num2);
        break;  
case "%":
        console.log(num1 % num2);
        break;          
case "koren":
        console.log(Math.sqrt(num1));
        break;
    default:
        console.log("неизвестный символ");
        break;  
}
case 5:
    
    const DogAge = Number(prompt("Введите возраст вашей собаки "));
    let humanYears;
if (DogAge <= 2) {
    humanYears = DogAge * 10.5;
} else {
    humanYears = 21 + (DogAge - 2) * 4;
}
console.log(`Возраст вашей собаки в человеческих годах: ${humanYears}`);
break;
case 6:
    let ResulMeters;
    let ResulFinal;
    const ChisloDlini = Number(prompt());
    console.log("Из какой единицы измерения вы хотите конвертировать? (m, cm, mm, km, in, ft)");
    const EdinitsaPervaya = prompt();
    console.log("В какую единицу измерения вы хотите конвертировать? (m, cm, mm, km, in, ft)");
    const EdinitsaVtoraya = prompt();
   
    if(EdinitsaPervaya === "m") ResulMeters = ChisloDlini;
    if(EdinitsaPervaya === "cm")ResulMeters = ChisloDlini / 100;
    if(EdinitsaPervaya === "mm")ResulMeters = ChisloDlini / 1000;
    if(EdinitsaPervaya === "km")ResulMeters = ChisloDlini * 1000;
    if(EdinitsaPervaya === "in")ResulMeters = ChisloDlini * 0.0254;
    if(EdinitsaPervaya === "ft")ResulMeters = ChisloDlini * 0.3048;

    if(EdinitsaVtoraya === "m") ResulFinal = ResulMeters;
    if(EdinitsaVtoraya === "cm")ResulFinal = ResulMeters * 100;
    if(EdinitsaVtoraya === "mm")ResulFinal = ResulMeters * 1000;
    if(EdinitsaVtoraya === "km")ResulFinal = ResulMeters / 1000;
    if(EdinitsaVtoraya === "in")ResulFinal = ResulMeters / 0.0254;
    if(EdinitsaVtoraya === "ft")ResulFinal = ResulMeters / 0.3048;
    console.log(`Результат: ${ResulFinal} ${EdinitsaVtoraya}`); 
    






case 7:
    console.log("Выход из программы");
    break;
default:
    console.log("Неизвестный выбор");
    break;  

}
} while (choise !== 7);

    





