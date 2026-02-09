let units = 350;
let bill = 0;
discout = 0;
if(units <= 100){
    bill = units*2;
}
else if(units <= 200){
    bill = 100 + 100 * 2 + (units-100) * 3;
    }
else if(units<=300){
    bill = 100 + 100 *2 +100 *3 +(units - 200) * 5;
}
else{
    bill = 100 + 100 *2 +100 * 3 + 100 * 5+(units- 300) * 7;
}

if(bill >= 1000){
    discout = bill * 10 / 100;
}
tamt = bill - discout;
console.log("Electricity bill is",bill);
console.log('Discount amount is',discout);
console.log('Total amount is',tamt);





