let selectedGoal = null;
let selectedTime = null;
let selectedEquipment = null;

const workouts = {

    strength: {

        none: [
            "Bodyweight Squats — 3 × 12",
            "Push-Ups — 3 × 10",
            "Reverse Lunges — 3 × 10",
            "Plank — 3 × 30 seconds"
        ],

        dumbbells: [
            "Goblet Squats — 3 × 12",
            "Dumbbell Rows — 3 × 10",
            "Shoulder Press — 3 × 10",
            "Romanian Deadlift — 3 × 12"
        ],

        gym: [
            "Leg Press — 3 × 10",
            "Lat Pulldown — 3 × 10",
            "Chest Press — 3 × 10",
            "Cable Row — 3 × 10"
        ]

    },

    cardio: {

        none: [
            "Jumping Jacks — 30 seconds",
            "High Knees — 30 seconds",
            "Mountain Climbers — 30 seconds",
            "Bodyweight Squats — 3 × 15"
        ],

        dumbbells: [
            "Dumbbell March — 30 seconds",
            "Dumbbell Thrusters — 3 × 10",
            "Dumbbell Step-Ups — 3 × 10",
            "Dumbbell Squats — 3 × 12"
        ],

        gym: [
            "Treadmill — 10 minutes",
            "Stationary Bike — 10 minutes",
            "Rowing Machine — 5 minutes",
            "Walking — 10 minutes"
        ]

    },

    mobility: {

        none: [
            "Arm Circles — 30 seconds",
            "Hip Circles — 30 seconds",
            "Cat-Cow — 10 reps",
            "Gentle Forward Fold — 30 seconds"
        ],

        dumbbells: [
            "Light Goblet Squats — 3 × 10",
            "Light Romanian Deadlift — 3 × 10",
            "Arm Circles — 30 seconds",
            "Hip Circles — 30 seconds"
        ],

        gym: [
            "Cable Face Pull — 3 × 12",
            "Light Leg Press — 3 × 10",
            "Hip Mobility — 30 seconds",
            "Shoulder Mobility — 30 seconds"
        ]

    }

};


// ==========================================
// SCREEN CONTROL
// ==========================================

function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.classList.remove("active");
    });

    const screen = document.getElementById(screenId);

    if (screen) {
        screen.classList.add("active");
    }

    if (screenId === "progress") {
        updateProgress();
        drawCharts();
    }

    window.scrollTo(0, 0);
}

function selectGoal(goal) {

    selectedGoal = goal;

    document.querySelectorAll(".goal-option").forEach(function(button) {
        button.classList.remove("selected");
    });

    const button =
        document.querySelector('[data-goal="' + goal + '"]');

    if (button) {
        button.classList.add("selected");
    }

    checkSelections();
}


// ==========================================
// SELECT TIME
// ==========================================

function selectTime(time) {

    selectedTime = Number(time);

    document.querySelectorAll(".time-option").forEach(function(button) {
        button.classList.remove("selected");
    });

    const button =
        document.querySelector('[data-time="' + time + '"]');

    if (button) {
        button.classList.add("selected");
    }

    checkSelections();
}

function selectEquipment(equipment) {

    selectedEquipment = equipment;

    document.querySelectorAll(".equipment-option").forEach(function(button) {
        button.classList.remove("selected");
    });

    const button =
        document.querySelector(
            '[data-equipment="' + equipment + '"]'
        );

    if (button) {
        button.classList.add("selected");
    }

    checkSelections();
}


function checkSelections() {

    const button =
        document.getElementById("generateButton");

    if (!button) {
        return;
    }

    if (
        selectedGoal !== null &&
        selectedTime !== null &&
        selectedEquipment !== null
    ) {

        button.disabled = false;
        button.textContent = "Generate My Workout";

    } else {

        button.disabled = true;
        button.textContent = "Choose Your Options";

    }
}


function generateWorkout() {

    if (
        selectedGoal === null ||
        selectedTime === null ||
        selectedEquipment === null
    ) {

        alert("Please choose all three options.");

        return;
    }


    let exercises =
        workouts[selectedGoal][selectedEquipment];


    if (selectedTime === 10) {
        exercises = exercises.slice(0, 3);
    }


    const workoutList =
        document.getElementById("workoutList");

    workoutList.innerHTML = "";


    exercises.forEach(function(exercise, index) {

        const card =
            document.createElement("div");

        card.className = "exercise-card";


        card.innerHTML = `

            <div class="exercise-number">
                ${index + 1}
            </div>

            <div class="exercise-info">

                <h3>${exercise}</h3>

                <p>
                    Complete at a comfortable pace.
                </p>

            </div>

            <button
                class="complete-exercise"
                onclick="completeExercise(this)">

                ✓

            </button>

        `;


        workoutList.appendChild(card);

    });


    const goalName =
        selectedGoal.charAt(0).toUpperCase() +
        selectedGoal.slice(1);

    const equipmentName =
        selectedEquipment === "none"
            ? "No equipment"
            : selectedEquipment.charAt(0).toUpperCase() +
              selectedEquipment.slice(1);


    document.getElementById("workoutSummary").textContent =
        `${selectedTime} minutes • ${goalName} • ${equipmentName}`;


    showScreen("workout");
}


function completeExercise(button) {

    const card =
        button.closest(".exercise-card");

    card.classList.toggle("completed");

    checkWorkoutCompletion();
}


function checkWorkoutCompletion() {

    const exercises =
        document.querySelectorAll(".exercise-card");

    const completed =
        document.querySelectorAll(
            ".exercise-card.completed"
        );

    const finishButton =
        document.getElementById("finishButton");


    if (
        exercises.length > 0 &&
        exercises.length === completed.length
    ) {

        finishButton.disabled = false;
        finishButton.textContent =
            "Finish Workout 🎉";

    } else {

        finishButton.disabled = true;
        finishButton.textContent =
            "Complete All Exercises";

    }
}


function finishWorkout() {

    const history =
        getWorkoutHistory();


    const workout = {

        date: new Date().toISOString(),

        goal: selectedGoal,

        time: selectedTime,

        equipment: selectedEquipment

    };


    history.push(workout);


    localStorage.setItem(
        "homeFitHistory",
        JSON.stringify(history)
    );


    updateProgress();

    drawCharts();

    showScreen("progress");
}


function getWorkoutHistory() {

    const saved =
        localStorage.getItem("homeFitHistory");

    if (!saved) {
        return [];
    }

    try {

        return JSON.parse(saved);

    } catch (error) {

        return [];

    }
}


function updateProgress() {

    const history =
        getWorkoutHistory();


let totalMinutes = 0;


    history.forEach(function(workout) {

        totalMinutes += Number(workout.time) || 0;

    });


    const workoutCount =
        history.length;


    const progressWorkouts =
        document.getElementById("progressWorkouts");

    const progressMinutes =
        document.getElementById("progressMinutes");

    const homeWorkoutCount =
        document.getElementById("homeWorkoutCount");

    const homeMinutes =
        document.getElementById("homeMinutes");

    const homeGoal =
        document.getElementById("homeGoal");


    if (progressWorkouts) {
        progressWorkouts.textContent = workoutCount;
    }

    if (progressMinutes) {
        progressMinutes.textContent = totalMinutes;
    }

    if (homeWorkoutCount) {
        homeWorkoutCount.textContent = workoutCount;
    }

    if (homeMinutes) {
        homeMinutes.textContent = totalMinutes;
    }


    if (homeGoal) {

        if (history.length === 0) {

            homeGoal.textContent = "—";

        } else {

            const lastWorkout =
                history[history.length - 1];

            homeGoal.textContent =
                capitalize(lastWorkout.goal);

        }

    }

}


function drawWeeklyChart() {

    const chart =
        document.getElementById("weeklyChart");

    if (!chart) {
        return;
    }


    const history =
        getWorkoutHistory();


    const days = [
        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat"
    ];


    const today =
        new Date();


    const values = [];


    for (let i = 6; i >= 0; i--) {

        const date =
            new Date(today);

        date.setDate(
            today.getDate() - i
        );


        const dateString =
            date.toDateString();


        let count = 0;


        history.forEach(function(workout) {

            const workoutDate =
                new Date(workout.date);


            if (
                workoutDate.toDateString() ===
                dateString
            ) {

                count++;

            }

        });


        values.push({
            day: days[date.getDay()],
            count: count
        });

    }


    const max =
        Math.max(
            ...values.map(function(item) {
                return item.count;
            }),
            1
        );


    chart.innerHTML = "";


    values.forEach(function(item) {

        const container =
            document.createElement("div");

        container.className = "bar-item";


        const bar =
            document.createElement("div");

        bar.className = "bar";


        const height =
            Math.max(
                5,
                (item.count / max) * 100
            );


        bar.style.height =
            height + "%";


        const label =
            document.createElement("div");

        label.className = "bar-label";

        label.textContent =
            item.day;


        container.appendChild(bar);
        container.appendChild(label);

        chart.appendChild(container);

    });

}

function drawGoalChart() {

    const chart =
        document.getElementById("goalChart");

    if (!chart) {
        return;
    }


    const history =
        getWorkoutHistory();


    const goals = {

        strength: 0,

        cardio: 0,

        mobility: 0

    };


    history.forEach(function(workout) {

        if (
            Object.prototype.hasOwnProperty.call(
                goals,
                workout.goal
            )
        ) {

            goals[workout.goal]++;

        }

    });


    const max =
        Math.max(
            goals.strength,
            goals.cardio,
            goals.mobility,
            1
        );


    chart.innerHTML = "";


    Object.keys(goals).forEach(function(goal) {

        const row =
            document.createElement("div");

        row.className = "goal-row";


        const label =
            document.createElement("div");

        label.className = "goal-label";


        const name =
            document.createElement("span");

        name.textContent =
            capitalize(goal);


        const number =
            document.createElement("span");

        number.textContent =
            goals[goal];


        label.appendChild(name);
        label.appendChild(number);


        const track =
            document.createElement("div");

        track.className = "goal-track";


        const fill =
            document.createElement("div");

        fill.className = "goal-fill";


        const width =
            goals[goal] === 0
                ? 0
                : (goals[goal] / max) * 100;


        fill.style.width =
            width + "%";


        track.appendChild(fill);

        row.appendChild(label);
        row.appendChild(track);

        chart.appendChild(row);

    });

}


function drawCharts() {

    drawWeeklyChart();

    drawGoalChart();

}


function capitalize(text) {

    if (!text) {
        return "";
    }

    return text.charAt(0).toUpperCase() +
           text.slice(1);

}

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateProgress();

        checkSelections();

        drawCharts();

    }
);