// Example queries for each site; a link with #/search/… opens the search window with that query.
const EXAMPLES = {
  uk: ['тварини', 'лабіринти', 'дитина плутає літери б і д'],
  ro: ['animale', 'labirinturi', 'copilul meu confundă literele b și d'],
  pl: ['zwierzęta', 'labirynty', 'moje dziecko myli litery b i d'],
  en: ['animals', 'cutting', 'quiet activity for a three year old'],
}

const language = document.documentElement.lang

for (const query of EXAMPLES[language]) {
  const link = document.createElement('a')
  link.href = `#/search/${encodeURIComponent(query)}`
  link.textContent = query
  const item = document.createElement('li')
  item.append(link)
  document.getElementById('examples').append(item)
}

document.querySelector(`nav a[href="?lang=${language}"]`).setAttribute('aria-current', 'page')
