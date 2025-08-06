document.addEventListener("DOMContentLoaded", ()=>{
    const storedTasks = JSON.parse(localStorage.getItem('tasks'))

    if(storedTasks){
        storedTasks.forEach((i)=>tasks.push(i));
        updateList();
        statsUpdate();
    }
})

let tasks=[];

const saveTasks = ()=>{
    localStorage.setItem('tasks' , JSON.stringify(tasks));
}

const addTask= ()=>{
    const inputTask=document.getElementById('taskInput');
    const text = inputTask.value.trim();

    if(text){
        tasks.push({text:text,completed:false});
        inputTask.value='';
    }
    console.log(tasks);
    updateList();
    statsUpdate();
    saveTasks();
}

const toggleTaskComplete=(i)=>{
    tasks[i].completed=!tasks[i].completed;
    console.log({tasks});
    updateList();
    statsUpdate();
    saveTasks();
};

const deleteTask =(i)=>{
    tasks.splice(i,1);
    updateList();
    statsUpdate();
    saveTasks();
}

const editTask=(i)=>{
    const taskInput=document.getElementById('taskInput');
    taskInput.value=tasks[i].text;

    tasks.splice(i,1);
    updateList();
    statsUpdate();
    saveTasks();
}

const statsUpdate=(i)=>{
    const completedTask=tasks.filter((i)=>i.completed).length;
    const totalTasks=tasks.length;
    const progress = completedTask/totalTasks * 100;
    const progressline=document.getElementById('progressline');
    progressline.style.width=`${progress}%`;

    document.getElementById('num').innerText=`${completedTask}/${totalTasks}`;

    if(tasks.length && completedTask === totalTasks){
        animation();
    }
}



const updateList = ()=>{
    const tasklist = document.getElementById('task-list');
    tasklist.innerHTML='';
    
    tasks.forEach((task,index)=>{
        const listItem = document.createElement('li');

        listItem.innerHTML=`<div class="taskitem">
 <div class="task ${task.completed ? 'completed' : ''}" >
    <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''}/>
        <p>${task.text}</p>
</div>
    <div>
    <img src="https://logowik.com/content/uploads/images/888_edit.jpg" class="flower-img"  onClick="editTask(${index})" />
    <img src="https://image.shutterstock.com/image-vector/delete-icon-clear-remove-erase-260nw-1263179560.jpg" class="flower-img" onClick="deleteTask(${index})" />
</div>
</div>`
        
        
        listItem.addEventListener('change',() =>toggleTaskComplete(index));

        tasklist.append(listItem);
    })
}

document.getElementById('new_task').addEventListener('click',function(e){
    e.preventDefault();

    addTask();
})

const animation = ()=>{
    const defaults = {
  spread: 360,
  ticks: 50,
  gravity: 0,
  decay: 0.94,
  startVelocity: 30,
  shapes: ["star"],
  colors: ["FFE400", "FFBD00", "E89400", "FFCA6C", "FDFFB8"],
};

function shoot() {
  confetti({
    ...defaults,
    particleCount: 40,
    scalar: 1.2,
    shapes: ["star"],
  });

  confetti({
    ...defaults,
    particleCount: 10,
    scalar: 0.75,
    shapes: ["circle"],
  });
}

setTimeout(shoot, 0);
setTimeout(shoot, 100);
setTimeout(shoot, 200);
}