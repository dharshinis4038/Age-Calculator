let dob = document.querySelector('#dob');
let btnCalculate = document.querySelector('#btn-calculate');
let result = document.querySelector('#result');

function Age(){
    let today = new Date();
    let  birthDay = new Date(dob.value);
   
    let year = today.getFullYear() - birthDay.getFullYear();
    let month = today.getMonth() - birthDay.getMonth();
    let day = today.getDay() - birthDay.getDay();

    if(day <0){
        month--;
        const lastMonth = new Date(today.getFullYear(),today.getMonth(),0);
        day +=lastMonth.getDate();
    }
    if(month<0){
        year--;
        month+=12;
    }
    result.innerHTML = `Your Age is <span> ${year} Years ${month} months ${day} days <span>`
}

btnCalculate.addEventListener('click',Age);