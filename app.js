// Get UI
const getcurmonth = document.getElementById('curmonth');
const getcuryear = document.getElementById('curyear');
const getuimonths = document.getElementById("months");
const getuiyears = document.getElementById('years');
const getcaldays = document.getElementById('caldays');
const getmonthbtn = document.querySelector('.month-btn');
const getyearbtn = document.querySelector('.year-btn');

const months = ["Jan","Feb","Mar","Apr","May","Jun","July","Aug","Sep","Oct","Nov","Dec"];
let startyear = 2020;
let endyear = 2030;

let month,year;

// page reload or load and start working
window.addEventListener('load',function(){
    // console.log('hay i am working');    // hay i am working

    let getday = new Date();
    month = getday.getMonth();      
    year = getday.getFullYear();

    // console.log(getday);    // Thu Aug 28 2025 11:38:18 GMT+0630 (Myanmar Time)
    // console.log(month);     // 7 
    // console.log(year);      // 2025

    getcurmonth.textContent = months[month];
    getcuryear.textContent = year;

    initmonths();
    inityears();
    initdays();
    
});

function initmonths(){
    // console.log("i am month");

    getuimonths.innerHTML = '';

    // we have to create div element and loop months and display in getuimonths like following element
    // <div class="dropdown-item">Jan</div>

    for(let x = 0; x < months.length; x++){
        // console.log(x);     // 0 - 11

        const newdiv = document.createElement("div");
        newdiv.textContent = months[x];
        newdiv.classList.add("dropdown-item");

        // newdiv.addEventListener('click',function(){

            // => Method 1
            // console.log(x);         // 11    current month index
            // month = x;
            // getcurmonth.textContent = months[x];
            // initdays();

            // => Method 2
            // console.log(this);      // <div class="dropdown-item">Dec</div>
            // console.log(this.textContent);      // Dec Jan Feb
            // month = months.indexOf(this.textContent);       // Value to Index (eg : Feb to Index 1)
            // console.log(month);         // 11    current month index
            // getcurmonth.textContent = months[month];
            // console.log(getcurmonth.textContent);       // Dec
            // initdays();

        // });

        // => Method 3
        newdiv.onclick = updatemothdays(x);

        // console.log(newdiv);
        // add created div elements to getuimonths
        getuimonths.appendChild(newdiv);
        
    }
    
}   

function updatemothdays(idx){
    // console.log(idx);       // 0 to 11

    let selectmonth = idx;
    // console.log(selectmonth);       // 0 to 11

    return function(){
        month = selectmonth;
        // console.log(month);     // 11

        getcurmonth.textContent = months[month];
        initdays();
    }
}

function inityears(){
    // console.log("i am year");

    getuiyears.innerHTML = "";

    // we have to create div element and loop months and display in getuiyears like following element
    // <div class="dropdown-item">2020</div>

    for(let x = startyear; x <= endyear; x++){
        // console.log(x);     // 2020 - 2030

        const newdiv = document.createElement("div");
        newdiv.textContent = x;
        newdiv.classList.add("dropdown-item");

        // newdiv.addEventListener('click',function(){
            
            // => Method 1
            // console.log(x);     // 2030     current year index
            // year = x;
            // getcuryear.textContent = year;
            // initdays();
            
            // => Method 2
            // console.log(this);      //  <div class="dropdown-item">2030</div>
            // console.log(this.textContent);      // 2030
            // year = this.textContent;
            // getcuryear.textContent = year;
            // initdays();

        // });

        // => Method 3
        // newdiv.onclick = updateyeardays(x);

        // => Method 4
        // newdiv.onclick = ()=>{
            // console.log(x);     // 2020 2021 2022 ...
            // year = x;
            // getcuryear.textContent = year;
            // initdays();
        // }

        // => Method 5
        // self invoking function 
        newdiv.onclick = (function(){
            // console.log(x);     // 2020 - 2030

            let selectyear = x; 
            // console.log(selectyear);    // 2020 - 2030

            return function(){
                year = selectyear;
                // console.log(year);      // 2030

                getcuryear.textContent = year;
                initdays();
            };

        })();

        // console.log(newdiv);
        // add created div elements to getuiyears
        getuiyears.appendChild(newdiv);
        
    }

}

// function updateyeardays(idx){
//     // console.log(idx);       // 2020 - 2030

//     let selectyear = idx;
//     // console.log(selectyear);       // 2020 - 2030

//     return function(){
//         year = selectyear;
//         // console.log(year);     // 2030

//         getcuryear.textContent = year;
//         initdays();
//     }
// }

function initdays(){
    // console.log("i am day");

    getcaldays.innerHTML = '';
                        // 2025  7
    let tmpdays = new Date(year,month,0);       
        // console.log(tmpdays);       // Thu Jul 31 2025 00:00:00 GMT+0630 (Myanmar Time)
    let getalldays = alldays(year,month);
        // console.log(getalldays);    // 31
    // This is for blank
    let getprevendday = tmpdays.getDay();
        // console.log(getprevendday);     // 4

    // looping and add blank day in getcaldays
    for(let x = 0; x <= getprevendday; x++){
        // console.log(x);     // 0 - 4

        // we have to create div element and loop blank day and display in getcaldays like following element
        // <label class="day blank"></label>
        let newlabel = document.createElement("label");
        newlabel.className = "day blank";
        // console.log(newlabel);      //
        
        getcaldays.appendChild(newlabel);
    }

    // looping and add days in getcaldays
    for(let y = 0; y < getalldays; y++){
        // console.log(y);     // 0 - 30

        // we need to add 1 cuz calendar date start 1
        let eachday = y+1;

        // we have to create div element and loop days and display in getcaldays like following element
        // <label class="day">1</label>
        let newlabel = document.createElement("label");
        newlabel.textContent = eachday;
        newlabel.classList.add("day");
        // console.log(newlabel);     //
        
        getcaldays.appendChild(newlabel);
    }
    
}

function alldays(year,month){
    // console.log(year,month);        // 2025 7

    let curmonalldays = new Date(year,month+1,0);
        // console.log(curmonalldays);     // Sun Aug 31 2025 00:00:00 GMT+0630 (Myanmar Time)
    curmonalldays = curmonalldays.getDate();
        console.log(curmonalldays);     // 31
    return curmonalldays;
}

// getmonthbtn.addEventListener('click',function(){

//     // console.log(this);          // <div class="btn month-btn">...</div>
//     // console.log(getmonthbtn);    // <div class="btn month-btn">...</div>
    
//     if(this.lastElementChild.classList.contains('show')){
//         this.lastElementChild.classList.remove('show');
//     }else{
//         this.lastElementChild.classList.add('show');
//     }

// });

getyearbtn.addEventListener('click',function(){

    // console.log(this);          // <div class="btn year-btn">...</div>
    // console.log(getyearbtn);    // <div class="btn year-btn">...</div>
    
    if(this.lastElementChild.classList.contains('show')){
        this.lastElementChild.classList.remove('show');
    }else{
        this.lastElementChild.classList.add('show');
    }

});


// console.log(new Date());        // Wed Aug 27 2025 13:22:12 GMT+0630 (Myanmar Time)
                    // year month day
// console.log(new Date(2023,1,10));       // Fri Feb 10 2023 00:00:00 GMT+0630 (Myanmar Time)
// console.log(new Date(2023,0,0));            // Sat Dec 31 2022 00:00:00 GMT+0630 (Myanmar Time)
// console.log(new Date(2023,5,0));                  // Wed May 31 2023 00:00:00 GMT+0630 (Myanmar Time)
// console.log(new Date(2023,1,30));           // Thu Mar 02 2023 00:00:00 GMT+0630 (Myanmar Time)







