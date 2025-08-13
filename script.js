let inputS, inputQs, btn, btn2, inputQ, form;
let header = createHeader();
let maindiv = createmaindiv();
let leftdiv = createleftdiv();
let leftupdiv = createleftupdiv();
let rightdiv = createrightdiv();

createinputS();
createinputQs();
createButton();
btn2 = createButton2();
createinputQ();
form = createform();

const STORAGE_KEY = "discussionQuestions";

function loadFromLocalStorage() {
  const allEntries = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  allEntries.forEach((entry, index) => {
    createBox(entry, index);
  });
}

loadFromLocalStorage();

function createHeader() {
  let header = document.createElement("header");
  header.innerText = "Discussion Portal";
  header.style.width = "100%";
  header.style.height = "5vw";
  header.style.backgroundColor = "#48BF91";
  header.style.color = "white";
  header.style.fontSize = "4vw";
  header.style.fontFamily = "sans-serif";
  header.style.textAlign = "center";
  header.style.lineHeight = "5vw";
  header.style.fontWeight = "bold";
  document.body.appendChild(header);
  return header;
}


function createmaindiv() {
  let maindiv = document.createElement("div");
  maindiv.style.height = "41vw";
  maindiv.style.width = "100%";
  maindiv.style.display = "flex";
  maindiv.style.gap = "1rem";
  maindiv.style.padding = "10px";
  document.body.appendChild(maindiv);
  return maindiv;
}

function createleftdiv() {
  let leftdiv = document.createElement("div");
  leftdiv.style.backgroundColor = "lightgrey";
  leftdiv.style.width = "50%";
  leftdiv.style.display = "flex";
  leftdiv.style.flexDirection = "column";
  leftdiv.style.padding = "10px";
  leftdiv.style.overflowY = "auto";
  leftdiv.style.borderRadius = "8px";
  maindiv.appendChild(leftdiv);
  return leftdiv;
}

function createleftupdiv() {
  let leftupdiv = document.createElement("div");
  leftupdiv.style.width = "100%";
  leftupdiv.style.height = "60px";
  leftupdiv.style.display = "flex";
  leftupdiv.style.alignItems = "center";
  leftupdiv.style.justifyContent = "space-between";
  leftupdiv.style.backgroundColor = "white";
  leftupdiv.style.border = "2px solid black";
  leftupdiv.style.padding = "0 10px";
  leftupdiv.style.marginBottom = "10px";
  leftupdiv.style.borderRadius = "5px";
  leftupdiv.style.boxSizing = "border-box";
  leftupdiv.style.flexWrap = "wrap";
  leftdiv.appendChild(leftupdiv);
  return leftupdiv;
}


function createrightdiv() {
  let rightdiv = document.createElement("div");
  rightdiv.style.width = "50%";
  rightdiv.style.backgroundColor = "white";
  rightdiv.style.borderRadius = "8px";
  rightdiv.style.padding = "20px";
  rightdiv.style.overflowY = "auto";
  rightdiv.style.boxShadow = "0 0 8px rgba(0,0,0,0.1)";
  rightdiv.innerHTML = `
    <h1>Welcome to Discussion Portal!</h1>
    <h3>Enter a subject and question to get started</h3>
  `;
  maindiv.appendChild(rightdiv);
  return rightdiv;
}


function createinputS() {
  inputS = document.createElement("input");
  inputS.type = "text";
  inputS.id = "inputSubject";
  inputS.placeholder = "Subject";
  inputS.style.padding = "0.5rem";
  inputS.style.marginBottom = "8px";
  inputS.style.borderRadius = "5px";
  inputS.style.border = "1px solid #ccc";
  inputS.style.width = "100%";
  inputS.style.boxSizing = "border-box";
  inputS.style.display = "none";
  rightdiv.appendChild(inputS);
}


function createinputQs() {
  inputQs = document.createElement("textarea");
  inputQs.id = "inputQuestion";
  inputQs.placeholder = "Question";
  inputQs.style.padding = "0.5rem";
  inputQs.style.width = "100%";
  inputQs.style.height = "80px";
  inputQs.style.borderRadius = "5px";
  inputQs.style.border = "1px solid #ccc";
  inputQs.style.marginBottom = "8px";
  inputQs.style.display = "none"; // initially hidden
  inputQs.style.resize = "vertical";
  rightdiv.appendChild(inputQs);
}


function createButton() {
  btn = document.createElement("button");
  btn.id = "submitQuestionBtn";
  btn.textContent = "Submit";
  btn.style.color = "white";
  btn.style.backgroundColor = "#007bff";
  btn.style.border = "none";
  btn.style.padding = "10px 20px";
  btn.style.borderRadius = "5px";
  btn.style.cursor = "pointer";
  btn.style.display = "none"; // initially hidden
  btn.style.fontSize = "16px";
  btn.style.marginBottom = "15px";

  btn.onclick = () => {
    const subjectValue = inputS.value.trim();
    const questionValue = inputQs.value.trim();

    if (subjectValue && questionValue) {
      const entry = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        inputS: subjectValue,
        inputQs: questionValue,
        answers: [],
        likes: 0,
        dislikes: 0,
      };

      const allEntries = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      allEntries.push(entry);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries));

      createBox(entry, allEntries.length - 1);

      inputS.value = "";
      inputQs.value = "";
      inputS.style.display = "none";
      inputQs.style.display = "none";
      btn.style.display = "none";

      rightdiv.innerHTML = `<h1>Question submitted!</h1><h3>Select a question from left to respond or delete.</h3>`;
    } else {
      alert("Please fill in both Subject and Question.");
    }
  };

  rightdiv.appendChild(btn);
}

//New Question Form Button
function createButton2() {
  btn2 = document.createElement("button");
  btn2.id = "newQuestionFormBtn";
  btn2.textContent = "New Question Form";
  btn2.style.color = "white";
  btn2.style.backgroundColor = "#28a745";
  btn2.style.border = "none";
  btn2.style.padding = "10px 20px";
  btn2.style.borderRadius = "5px";
  btn2.style.cursor = "pointer";
  btn2.style.fontSize = "16px";
  btn2.style.marginLeft = "10px";

  btn2.onclick = () => {
    rightdiv.innerHTML = `
      <h1>Welcome to Discussion Portal!</h1>
      <h3>Enter a subject and question to get started</h3>
    `;

    inputS.style.display = "block";
    inputQs.style.display = "block";
    btn.style.display = "inline-block";

    rightdiv.appendChild(inputS);
    rightdiv.appendChild(inputQs);
    rightdiv.appendChild(btn);
  };

  leftupdiv.appendChild(btn2);
  return btn2;
}

//Search Input
function createinputQ() {
  inputQ = document.createElement("input");
  inputQ.type = "text";
  inputQ.id = "searchQuestionsInput";
  inputQ.placeholder = "Search questions...";
  inputQ.style.padding = "0.5rem";
  inputQ.style.width = "100%";
  inputQ.style.maxWidth = "200px"; 
  inputQ.style.borderRadius = "5px";
  inputQ.style.border = "1px solid #ccc";
  inputQ.style.boxSizing = "border-box"; 
  inputQ.style.flexGrow = "1";

  inputQ.oninput = () => {
    filterQuestions(inputQ.value);
  };

  leftupdiv.appendChild(inputQ);
}

function filterQuestions(searchText) {
  const boxes = leftdiv.querySelectorAll(".result-box");
  boxes.forEach((box) => {
    const text = box.innerText.toLowerCase();
    if (text.includes(searchText.toLowerCase())) {
      box.style.display = "block";
    } else {
      box.style.display = "none";
    }
  });
}


function createBox(entry, index) {
  const box = document.createElement("div");
  box.style.border = "2px solid black";
  box.style.backgroundColor = "#f0f0f0";
  box.style.padding = "15px";
  box.style.fontSize = "16px";
  box.style.marginBottom = "10px";
  box.style.borderRadius = "5px";
  box.style.cursor = "pointer";
  box.className = "result-box";
  box.dataset.index = index;

  const content = document.createElement("div");
  content.innerText = `Subject: ${entry.inputS}\nQuestion: ${entry.inputQs}`;
  const meta = document.createElement("div");
  const dateObj = new Date(entry.timestamp);
  meta.innerText = `${dateObj.toLocaleDateString()} ${dateObj.toLocaleTimeString([], {
  hour: "2-digit",
  minute: "2-digit",
})}`;

  meta.style.fontSize = "12px";
  meta.style.marginTop = "6px";
  meta.style.color = "#666";
  box.appendChild(meta);

  box.appendChild(content);


  const likeDislikeInfo = document.createElement("div");
  likeDislikeInfo.innerText = `Likes: ${entry.likes || 0} | Dislikes: ${
    entry.dislikes || 0
  }`;
  likeDislikeInfo.style.marginTop = "8px";
  likeDislikeInfo.style.fontStyle = "italic";
  likeDislikeInfo.style.color = "#555";
  box.appendChild(likeDislikeInfo);

  // Like/Dislike Buttons
  const controlsDiv = document.createElement("div");
  controlsDiv.style.marginTop = "5px";

  const likeBtn = document.createElement("button");
  likeBtn.textContent = "👍";
  likeBtn.style.marginRight = "10px";
  likeBtn.style.cursor = "pointer";
  likeBtn.onclick = (e) => {
    e.stopPropagation();
    const allEntries = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    allEntries[index].likes = (allEntries[index].likes || 0) + 1;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries));
    refreshLeftPanel();
  };

  const dislikeBtn = document.createElement("button");
  dislikeBtn.textContent = "👎";
  dislikeBtn.style.cursor = "pointer";
  dislikeBtn.onclick = (e) => {
    e.stopPropagation();
    const allEntries = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    allEntries[index].dislikes = (allEntries[index].dislikes || 0) + 1;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries));
    refreshLeftPanel(); 
  };

  controlsDiv.appendChild(likeBtn);
  controlsDiv.appendChild(dislikeBtn);
  box.appendChild(controlsDiv);

  box.onclick = () => {
    openQuestionDetails(index);
  };

  leftdiv.appendChild(box);
  return box;
}
function refreshLeftPanel() {
  leftdiv.innerHTML = "";
  leftdiv.appendChild(leftupdiv);
  const allEntries = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  allEntries.forEach((entry, index) => {
    createBox(entry, index);
  });
}


function openQuestionDetails(index) {
  const allEntries = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  const entry = allEntries[index];

  if (!entry) return;

  rightdiv.innerHTML = `
//     const dateObj = new Date(entry.timestamp);
// rightdiv.innerHTML = `
  const dateObj = new Date(entry.timestamp);
rightdiv.innerHTML = `
  <h2>Subject: ${entry.inputS}</h2>
  <p style="white-space: pre-wrap; font-size: 18px; font-weight: 500;">Question: ${entry.inputQs}</p>
  <p style="font-size: 13px; color: gray;">
    ${dateObj.toLocaleDateString()} ${dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
  </p>
  <h3>Responses:</h3>
  <div id="responsesContainer" style="margin-bottom: 15px; max-height: 200px; overflow-y: auto; border: 1px solid #ccc; padding: 10px; border-radius: 5px; background: #fafafa;"></div>
`;

  // Add responses
  const responsesContainer = rightdiv.querySelector("#responsesContainer");
  if (entry.answers.length == 0) {
    responsesContainer.innerText = "No responses yet.";
  } else {
    entry.answers.forEach((ans, i) => {
      const resDiv = document.createElement("div");
      resDiv.style.borderBottom = "1px solid #ddd";
      resDiv.style.padding = "5px 0";

      resDiv.innerHTML = `
    <strong>${ans.name}:</strong> ${ans.comment}<br/>
    <span>Likes: ${ans.likes || 0} | Dislikes: ${ans.dislikes || 0}</span>
  `;
      const meta = document.createElement("div");
      const dateObj = new Date(ans.timestamp);
      meta.innerText = `${dateObj.toLocaleDateString()} ${dateObj.toLocaleTimeString([], {
  hour: "2-digit",
  minute: "2-digit",
})}`;
      meta.style.fontSize = "12px";
      meta.style.color = "#555";
      meta.style.marginTop = "4px";
      resDiv.appendChild(meta);
      // Like button
      const likeBtn = document.createElement("button");
      likeBtn.textContent = "👍";
      likeBtn.style.marginRight = "5px";
      likeBtn.onclick = () => {
        ans.likes = (ans.likes || 0) + 1;
        allEntries[index].answers[i] = ans;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries));
        openQuestionDetails(index);
      };

      // Dislike button
      const dislikeBtn = document.createElement("button");
      dislikeBtn.textContent = "👎";
      dislikeBtn.style.marginRight = "5px";
      dislikeBtn.onclick = () => {
        ans.dislikes = (ans.dislikes || 0) + 1;
        allEntries[index].answers[i] = ans;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries));
        openQuestionDetails(index);
      };

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.style.marginRight = "5px";
      editBtn.onclick = () => {
        const newName = prompt("Edit name", ans.name);
        const newComment = prompt("Edit comment", ans.comment);
        if (newName && newComment) {
          ans.name = newName;
          ans.comment = newComment;
          allEntries[index].answers[i] = ans;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries));
          openQuestionDetails(index);
        }
      };

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.onclick = () => {
        if (confirm("Delete this response?")) {
          allEntries[index].answers.splice(i, 1);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries));
          openQuestionDetails(index);
        }
      };

  
      resDiv.appendChild(document.createElement("br"));
      resDiv.appendChild(likeBtn);
      resDiv.appendChild(dislikeBtn);
      resDiv.appendChild(editBtn);
      resDiv.appendChild(deleteBtn);

      responsesContainer.appendChild(resDiv);
    });
  }

  rightdiv.appendChild(form);
  form.style.display = "block";
  form.dataset.index = index;


  form.querySelector("#inputTitle").value = "";
  form.querySelector("#inputDescription").value = "";


  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete Question";
  deleteBtn.style.backgroundColor = "red";
  deleteBtn.style.color = "white";
  deleteBtn.style.border = "none";
  deleteBtn.style.padding = "10px 20px";
  deleteBtn.style.borderRadius = "5px";
  deleteBtn.style.cursor = "pointer";
  deleteBtn.style.marginTop = "10px";

  deleteBtn.onclick = () => {
    if (confirm("Are you sure you want to delete this question?")) {
      allEntries.splice(index, 1);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries));
      location.reload();
    }
  };

  rightdiv.appendChild(deleteBtn);
}

function createform() {
  let form = document.createElement("div");
  form.id = "resform";
  form.style.borderRadius = "5px";
  form.style.marginTop = "10px";
  form.style.backgroundColor = "beige";
  form.style.padding = "15px";

  form.innerHTML = `
    <h3>Add Response</h3>
    <input type="text" id="inputTitle" placeholder="Enter Name" style="padding: 8px; width: 100%; margin-bottom: 10px; border-radius: 5px; border: 1px solid #ccc;" />
    <textarea id="inputDescription" placeholder="Enter Comment" style="padding: 8px; width: 100%; height: 80px; border-radius: 5px; border: 1px solid #ccc;"></textarea>
  `;

  const resBtn = document.createElement("button");
  resBtn.textContent = "Submit Response";
  resBtn.style.color = "white";
  resBtn.style.backgroundColor = "green";
  resBtn.style.border = "none";
  resBtn.style.padding = "10px 20px";
  resBtn.style.borderRadius = "5px";
  resBtn.style.cursor = "pointer";
  resBtn.style.marginTop = "10px";
  resBtn.style.fontSize = "16px";

  resBtn.onclick = () => {
    const name = form.querySelector("#inputTitle").value.trim();
    const comment = form.querySelector("#inputDescription").value.trim();
    const index = form.dataset.index;

    if (name && comment && index != undefined) {
      const allEntries = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      const selectedEntry = allEntries[index];

      if (selectedEntry) {
        selectedEntry.answers.push({
          id: Date.now(),
          timestamp: new Date().toISOString(),
          name,
          comment,
          likes: 0,
          dislikes: 0,
        });

        localStorage.setItem(STORAGE_KEY, JSON.stringify(allEntries));
        openQuestionDetails(index); 
      }
    } else {
      alert("Please enter your name and comment.");
    }
  };

  form.appendChild(resBtn);

  form.style.display = "none";
  return form;
}
