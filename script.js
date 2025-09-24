function addTask(){
    let todo = document.getElementById('todoData').value;
    console.log(todo);  // user data
    
    let li = document.createElement('li');  // create a new list item
   li.innerHTML = `
        <div class="flex items-center justify-between mt-3 text-2xl  px-2 py-1 rounded shadow">
            <img src="https://www.freeiconspng.com/uploads/list-icons-free-icons-in-devine--icon-search-engine--5.png" width="20px" class="mr-2">
            <span class="task-text flex-1 pl-4">${todo}</span>
            <i class="fa-solid fa-pen text-blue-500 cursor-pointer mx-2" onclick="editTask(this)"></i>
            <i class="fa-solid fa-trash text-red-500 cursor-pointer" onclick="deleteTask(this)"></i>
        </div>`;
        // assign todo to the li tag
    
    document.getElementById('todoList').appendChild(li); // append each value to the list
}


function deleteTask(emt){
    let li = emt.parentNode;  // get the parent <div>
    li.parentNode.remove();    // remove the <li> containing this <div>
}


function editTask(emt) {
  const tasktext = emt.parentNode;
  const taskSpan = tasktext.querySelector('.task-text');

  const oldtxt = taskSpan.textContent;
  const newtxt = prompt('Enter Task', oldtxt);

  if (newtxt !== null && newtxt !== '') {
    taskSpan.textContent = newtxt;
  } else {
    taskSpan.textContent = oldtxt;
  }
}

    
