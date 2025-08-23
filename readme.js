// Get the container where you want to append the list
const markdownSection = document.querySelector('#markdown-section');

// Find all elements inside it with an id attribute
const elementsWithId = markdownSection.querySelectorAll('[id]');

// Create a <ul> to hold the links (optional)
const ul = document.createElement('ul');

elementsWithId.forEach(el => {
  const id = el.id;
  const text = el.innerText || el.textContent;

  // Create <li>
  const li = document.createElement('li');

  // Create <a>
  const a = document.createElement('a');
  a.className = 'section-link';
  a.href = `#${id}`;
  a.title = text;
  a.innerHTML = text;

  // Append <a> to <li>, then <li> to <ul>
  li.appendChild(a);
  ul.appendChild(li);
});

// Append the final list to the body or any container you want
document.body.appendChild(ul);

// Or, for example, append to a specific TOC container
// document.querySelector('#toc').appendChild(ul);

console.log( ul.innerHTML );
