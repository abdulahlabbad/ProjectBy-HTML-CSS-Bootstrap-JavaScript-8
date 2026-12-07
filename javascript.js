let exerciseName = document.getElementById('exerciseName');
let duration = document.getElementById('duration');
let caloriesBurned = document.getElementById('caloriesBurned');
let submit = document.getElementById('submit');

// create
let dataEx;
if (localStorage.exercise != null) {
    dataEx = JSON.parse(localStorage.exercise);
}
else {
    dataEx = [];
}

submit.onclick = function() {
    let newEx = {
        exerciseName: exerciseName.value,
        duration: duration.value,
        caloriesBurned: caloriesBurned.value,
    }

    if (exerciseName.value != '' && exerciseName.value != '' && caloriesBurned.value != '') {
        dataEx.push(newEx);
        clearData();
    }
    // save localstorage
    localStorage.setItem('exercise' , JSON.stringify(dataEx));
    showData();
    calcData();
}
showData();
calcData();

// clear data
function clearData() {
    exerciseName.value = '';
    duration.value = '';
    caloriesBurned.value = '';
}

// show data
function showData() {
    let table = '';
    for (let i = 0; i < dataEx.length ; i++) {
        table += `
        <tr class="text-white">
            <td class="ps-3 fs-5">${i + 1}</td>
            <td class="ps-5 fs-5">${dataEx[i].exerciseName}</td>
            <td class="ps-5 fs-5">${dataEx[i].duration}</td>
            <td class="ps-5 fs-5">${dataEx[i].caloriesBurned}</td>
            <td class="ps-4 fs-5"><button onclick = "deleteData(${i})" type="button" class="btn btn-danger btn-sm">Delete</button></td>
        </tr>
        `
    }
    document.getElementById('tbody').innerHTML = table;

}

// delete data
function deleteData(i) {
    dataEx.splice(i , 1);
    localStorage.exercise = JSON.stringify(dataEx);
    showData();
    calcData();
}

// search
function searchData(value){
    let table = '';
    for (let i = 0 ; i < dataEx.length ; i++){
        if (dataEx[i].exerciseName.includes(value)) {
            table += `
            <tr class="text-white">
                <td class="ps-3 fs-5">${i + 1}</td>
                <td class="ps-5 fs-5">${dataEx[i].exerciseName}</td>
                <td class="ps-5 fs-5">${dataEx[i].duration}</td>
                <td class="ps-5 fs-5">${dataEx[i].caloriesBurned}</td>
                <td class="ps-4 fs-5"><button onclick = "deleteData(${i})" type="button" class="btn btn-danger btn-sm">Delete</button></td>
            </tr>
            `
        }
    }
    document.getElementById('tbody').innerHTML = table;
}

// calc
function calcData() {
    let totalDuration = 0;
    let totalCalories = 0;
    for (let i = 0 ; i < dataEx.length ; i++) {
        totalDuration += Number(dataEx[i].duration);
        totalCalories += Number(dataEx[i].caloriesBurned);
    }

    document.getElementById('totalDuration').innerHTML = totalDuration;
    document.getElementById('totalCalories').innerHTML = totalCalories;
}
