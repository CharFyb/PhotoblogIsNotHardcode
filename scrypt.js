const header = document.createElement('header')
header.style.width = '100%'
header.style.maxWidth = '555px'
header.style.margin = '0 auto'
header.style.display = 'flex'
header.style.justifyContent = 'space-between'
header.style.alignItems = 'center'
header.style.paddingTop = '71px'
header.style.paddingBottom = '92px'
document.body.prepend(header)

const link1 = document.createElement('a')
link1.textContent = 'LIFESTYLE'
link1.style.fontSize = '14px'
link1.style.color = '#7D7D7D'

const link2 = document.createElement('a')
link2.textContent = 'PHOTODIARY'
link2.style.fontSize = '14px'
link2.style.color = '#7D7D7D'

const link3 = document.createElement('a')
link3.textContent = 'MUSIC'
link3.style.fontSize = '14px'
link3.style.color = '#7D7D7D'

const link4 = document.createElement('a')
link4.textContent = 'TRAVEL'
link4.style.fontSize = '14px'
link4.style.color = '#7D7D7D'

header.append(link1, link2, link3, link4)

const data = [
  {
    img: './img/first.png',
    subtitle: 'LIFESTYLE',
    title: 'More than just a music festival',
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.'
  },
  {
    img: './img/second.png',
    subtitle: 'LIFESTYLE',
    title: 'Life tastes better with coffee',
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.'
  },
  {
    img: './img/third.png',
    subtitle: 'PHOTODAIRY',
    title: 'American dream',
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.'
  },
  {
    img: './img/fourth.png',
    subtitle: 'PHOTODAIRY',
    title: 'A day exploring the Alps',
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.'
  },
  {
    img: './img/fifth.png',
    subtitle: 'LIFESTYLE',
    title: 'Top 10 song for running',
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.'
  },
  {
    img: './img/sixth.png',
    subtitle: 'LIFESTYLE',
    title: 'Cold winter days',
    text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.'
  }
]

const main = document.createElement('main')
main.style.width = '100%'
main.style.maxWidth = '906px'
main.style.margin = '0 auto'
main.style.display = 'flex'
main.style.flexDirection = 'column'
main.style.alignItems = 'center'
document.body.append(main)

const section = document.createElement('section')
section.style.display = 'grid'
section.style.gridTemplateColumns = '1fr 1fr'
section.style.columnGap = '65px'
section.style.rowGap = '130px'

main.append(section)

data.forEach(box => {
  const div = document.createElement('div')
  div.style.width = '100%'
  div.style.maxWidth = '421px'
  div.style.display = 'flex'
  div.style.flexDirection = 'column'
  div.style.alignItems = 'flex-start'

  const img = document.createElement('img')
  img.src = box.img
  img.alt = box.title
  img.style.width = '100%'
  img.style.maxWidth = '421px'
  img.style.height = 'auto'
  img.style.display = 'block'

  const subtitle = document.createElement('p')
  subtitle.textContent = box.subtitle
  subtitle.style.color = '#B4AD9E'
  subtitle.style.fontSize = '14px'
  subtitle.style.marginTop = '62px'
  subtitle.style.marginBottom = '32px'

  const title = document.createElement('h2')
  title.textContent = box.title
  title.style.fontSize = '30px'
  title.style.color = '#626262'
  title.style.marginBottom = '40px'

  const text = document.createElement('p')
  text.textContent = box.text
  text.style.fontSize = '14px'
  text.style.color = '#626262'
  text.style.margin = '0'

  div.append(img, subtitle, title, text)
  section.append(div)
})

const button = document.createElement('button')
button.style.width = '165px'
button.style.height = '60px'
button.textContent = 'Load more'
button.style.padding = '20px 48px'
button.style.border = '1px solid #626262'
button.style.margin = '90px auto 66px'
button.style.cursor = 'pointer'
button.style.background = 'none'

main.append(button);
