const quotes = [
  {
    "quotes": "The only way to do great work is to love what you do.",
    "author": "Steve Jobs"
  },
  {
    "quotes": "In the middle of every difficulty lies opportunity.",
    "author": "Albert Einstein"
  },
  {
    "quotes": "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "author": "Winston Churchill"
  },
  {
    "quotes": "Believe you can and you're halfway there.",
    "author": "Theodore Roosevelt"
  },
  {
    "quotes": "Do what you can, with what you have, where you are.",
    "author": "Theodore Roosevelt"
  },
  {
    "quotes": "Everything you’ve ever wanted is on the other side of fear.",
    "author": "George Addair"
  },
  {
    "quotes": "It does not matter how slowly you go as long as you do not stop.",
    "author": "Confucius"
  },
  {
    "quotes": "You miss 100% of the shots you don't take.",
    "author": "Wayne Gretzky"
  },
  {
    "quotes": "The future belongs to those who believe in the beauty of their dreams.",
    "author": "Eleanor Roosevelt"
  },
  {
    "quotes": "It always seems impossible until it's done.",
    "author": "Nelson Mandela"
  },
  {
    "quotes": "Happiness is not something ready made. It comes from your own actions.",
    "author": "Dalai Lama"
  },
  {
    "quotes": "Don't watch the clock; do what it does. Keep going.",
    "author": "Sam Levenson"
  },
  {
    "quotes": "Whether you think you can, or you think you can't – you're right.",
    "author": "Henry Ford"
  },
  {
    "quotes": "The best time to plant a tree was 20 years ago. The second best time is now.",
    "author": "Chinese Proverb"
  },
  {
    "quotes": "Your time is limited, so don't waste it living someone else's life.",
    "author": "Steve Jobs"
  },
  {
    "quotes": "If you want to lift yourself up, lift up someone else.",
    "author": "Booker T. Washington"
  },
  {
    "quotes": "What we think, we become.",
    "author": "Buddha"
  },
  {
    "quotes": "Dream big and dare to fail.",
    "author": "Norman Vaughan"
  },
  {
    "quotes": "Act as if what you do makes a difference. It does.",
    "author": "William James"
  },
  {
    "quotes": "Turn your wounds into wisdom.",
    "author": "Oprah Winfrey"
  }
]
let p = document.getElementById("quotes")
let q = document.getElementById("Random")
q.addEventListener("click", function(){
    let num = Math.floor(Math.random()*quotes.length)
    console.log(quotes[num])
    p.innerHTML = `${quotes[num].quotes}<br>
    (Author ->  ${quotes[num].author}  )`
}) 