

// Lesson_#3

let titleProject = 'Оценка стоимости';
let screensValue = 'Шаблонные, с уникальным дизайном, с анимациями';
let screensPrice = 14999;
let percentage = 20;
let fullPrice = 300000;
let responsive = true;

console.log(titleProject, screensValue, screensPrice, percentage, fullPrice, responsive);


// Lesson_#4

titleProject = prompt('Название проекта?');
screensValue = prompt('шаблонные, с уникальным дизайном, с анимациями');
responsive = confirm('Нужен ли респонсивный сайт?');

let service1 = prompt('Какой сервис нужен?');
let servicePrice1 = +prompt('Сколько это будет стоить?');
let service2 = prompt('Какой еще сервис тебе нужен?');
let servicePrice2 = +prompt('Сколько будет стоить этот второй сервис?');

fullPrice = screensPrice + servicePrice1 + servicePrice2;

let percentForClient = 15;
let discount = fullPrice * percentForClient / 100;
let servicePercentPrice = fullPrice - discount;


servicePercentPrice = Math.round(servicePercentPrice);

if (fullPrice > 50000) {

    console.log('Скидка 10%');
} else if  (fullPrice > 20000 && fullPrice <= 50000) {
    console.log('Сделаем скидку 5%');
} else if  (fullPrice > 0 && fullPrice <= 20000) {
    console.log('Скидка не предусмотрена');    
} else {
    console.log('Что то пошло не так');    
}

alert(`Итоговая цена для клиента после скидки: ${servicePercentPrice.toLocaleString('ru-RU')}`);
