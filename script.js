//From Input
const employeeName = document.getElementById("empName");
const hoursWork = document.getElementById("hours");
const tax = document.getElementById("tax");
const rate = document.getElementById('rate');
const otherDed = document.getElementById("otherDed");

// for number count of the row in table and serves as id
let rowcount = 0;

//initial row edit state
let rowEdit = null;

//Form
const PayrollForm = document.getElementById("payrollForm");
const payrollTbody = document.getElementById("payrollTbody");

//Message
const notif = document.getElementById("msg");

//Dashboard
let sumEmployee = document.getElementById("sumEmployees");
let sumGross = document.getElementById("sumGross");
let sumDed = document.getElementById("sumDed");
let sumNet = document.getElementById("sumNet");

//Button
const submitbtn = document.getElementById("submitBtn");
const clearbtn = document.getElementById("resetBtn");
const clearAll = document.getElementById("clearAllBtn");


//EventListener
submitbtn.addEventListener("click",addpayroll);
clearbtn.addEventListener("click",clearfields);
clearAll.addEventListener("click",clearall);



//Functions

//add
function addpayroll(){

    const HoursWork = Number(hoursWork.value);
    const Tax = Number(tax.value);
    const Rate = Number(rate.value);
    const OtherDed = Number(otherDed.value);

    if(!employeeName.value.trim()){
        document.getElementById("msg").innerHTML = "Please Input Name";
        notif.style.color = "red";
        return;
    }

    const gross = HoursWork * Rate;
    const taxDed = gross *(Tax/100);
    const netpay = gross - taxDed - OtherDed;

    //If the row is existing and only for editing
    if(rowEdit){
        const cells = rowEdit.querySelectorAll("td");
        cells[1].textContent = employeeName.value;
        cells[2].textContent = HoursWork.toFixed(2);
        cells[3].textContent = Rate.toFixed(2);
        cells[4].textContent = gross.toFixed(2);
        cells[5].textContent = Tax.toFixed(2);
        cells[6].textContent = OtherDed.toFixed(2);
        cells[7].textContent = netpay.toFixed(2);

        //set the row edit to null again after submiting
        rowEdit = null;
        computetotal();
        clearfields();
    }

    //else if it is new it will add a new data
    else{
        //Increment the row count
        rowcount++;

        //For creating a new row in the table
        const newRow = document.createElement("tr");

        newRow.innerHTML =`
                <td>${rowcount}</td>
                <td>${employeeName.value}</td>
                <td>${HoursWork}</td>
                <td>${Rate.toFixed(2)}</td>
                <td>${gross.toFixed(2)}</td>
                <td>${Tax.toFixed(2)}</td>
                <td>${OtherDed.toFixed(2)}</td>
                <td>${netpay.toFixed(2)}</td>
                <td><button type="button" onclick="edit(this)">Edit</button></td>
                <td><button type="button" onclick="deleteRow(this)">Delete</button></td>
                `;

        //Add now to the table body
        payrollTbody.appendChild(newRow);
        computetotal();
    }

   //clear fields
   clearfields();

}


//Edit function
function edit(button){
    const row = button.closest("tr");
    const cells = row.querySelectorAll("td");

    employeeName.value=cells[1].textContent;
    hoursWork.value=cells[2].textContent;
    tax.value =cells[5].textContent.replace("₱","");
    rate.value = cells[3].textContent.replace("₱","");
    otherDed.value= cells[6].textContent.replace("₱","");
    rowEdit = row;

    computetotal();
}


//Delete row
function deleteRow(button){
    button.closest("tr").remove();
    rowcount--;
    computetotal();
}

//clear fields
function clearfields(){
    employeeName.value="";
    hoursWork.value="";
    tax.value ="10";
    rate.value = "";
    otherDed.value= "";
}

//clear all from table
function clearall(){
    payrollTbody.innerHTML = "";
    computetotal();
}

function computetotal(){
    const allrows = payrollTbody.querySelectorAll("tr");
    let totalGross =0;
    let totalDed = 0;
    let totalNet = 0;

    allrows.forEach(rows =>{
        const cells = rows.querySelectorAll("td");
        const parseValue = Parse => parseFloat(String(Parse).replace(/[^0-9.-]+/g,'')) || 0;
        totalGross += parseValue(cells[4].textContent);
        totalDed +=parseValue(cells[6].textContent) + parseValue(cells[5].textContent);
        totalNet+=parseValue(cells[7].textContent);
    });

    sumEmployee.textContent = allrows.length;
    sumGross.textContent = `₱${totalGross.toFixed(2)}`;
    sumDed.textContent = `₱${totalDed.toFixed(2)}`;
    sumNet.textContent = `₱${totalNet.toFixed(2)}`;

}
