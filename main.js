// -------------- To DO LIST -------------------

let input = document.getElementById('input')
let addBtn = document.getElementById('addBtn')
let list = document.getElementById('list')

addBtn.addEventListener('click', function() {
    let text = input.value.trim()

    if (text !== "") {
        let li = document.createElement('li')
        li.textContent = text
        list.appendChild(li)   
        li.className = 'li'
        
        // Кнопка удалить
        let del = document.createElement('span')
        del.textContent = '🗑️'
        del.className = 'delete'

        del.addEventListener('click', function() {
            li.remove()
        })
        li.appendChild(del)
        input.value = ""
    }
})

let box = document.getElementById('box') 

let students = [
    {
        name: 'Iman',
        age: 16,
        id: 1
    },
    {
        name: 'Zalkar',
        age: 15,
        id: 2
    },
    {
        name: 'Askat',
        age: 17,
        id: 3
    },
    {
        name: 'Beksultan',
        age: 16,
        id: 4
    },
    {
        name: 'Eliza',
        age: 18,
        id: 5
    },
    {
        name: 'Bayastan',
        age: 17,
        id: 6
    },
    {
        name: 'Nurmuhammed',
        age: 16,
        id: 7
    },
    {
        name: 'Arsen',
        age: 16,
        id: 8,
        image: 'https://stimg.cardekho.com/images/carexteriorimages/930x620/BMW/M5-2025/11821/1719462197562/front-left-side-47.jpg'
    }
]
box.innerHTML = students.map((student) => {
    return `
    <h1>Студент: ${student.name}</h1>
    <img src=${student.image}>
    `
}).join('')

// Создать массив cars, 20 машина - марка,  год выпуска, описание, цена, фото, id