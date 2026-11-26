const menu = [
  { id: 'starters', title: 'Starters & Chaat', items: [
    ['Aloo Tikki', '£0.50'], ['Samosa', '£0.50'], ['Spring Rolls', '£0.60 †'],
    ['Bread Pakora', '£0.75'], ['Papri Chaat', '£4.00'], ['Samosa Chaat', '£4.00'],
    ['Tikki Chaat', '£4.00'], ['Pani Puri (Gol Goppa Box)', '£7.00'],
    ['Pakora (Onion Bhaji)', '£9.00 / kg'], ['Gobi Pakora', '£10.00 / kg'], ['Paneer Pakora', '£12.00 / kg']
  ] },
  { id: 'curries', title: 'Curries', subtitle: 'Grab & Go — Medium / Large', items: [
    ['Curry Pakora', '£5.00 / £6.00'], ['Aloo Baingan', '£5.00 / £6.00'],
    ['Aloo Gobi', '£5.00 / £6.00'], ['Chana', '£5.00 / £6.00'], ['Daal', '£5.00 / £6.00'],
    ['Saag', '£6.00 / £7.00'], ['Chilli Paneer', '£6.00 / £7.00'], ['Mutter Paneer', '£6.00 / £7.00'],
    ['Palak Paneer', '£6.00 / £7.00'], ['Shahi Paneer', '£6.00 / £7.00'], ['Mix Veg', '£6.00 / £7.00']
  ] },
  { id: 'rice', title: 'Rice & Yoghurt', items: [
    ['Plain Yoghurt', '£2.00'], ['Bundi Yoghurt', '£3.00'], ['Raita', '£3.00'],
    ['Plain Rice', '£2.50'], ['Veg Rice', '£3.00'], ['Dahi Bhalla', '£4.50']
  ] },
  { id: 'offers', title: 'Special Offers', items: [
    ['Chole Bhature', '£5.00'], ['2 Aloo Parantha & Tea', '£5.00'], ['Aloo Tikki Burger', '£4.00']
  ] },
  { id: 'sweets', title: 'Sweets', items: [
    ['Rasmalai', '£5.00 for 1 ptn'], ['Besan', '£9.00 / kg'], ['Jalebi', '£8.00 / kg'],
    ['Besan Ladoo', '£10.00 / kg'], ['Moti Chur Laddoo', '£9.00 / kg'], ['Gajrella', '£10.00 / kg'],
    ['Patisa', '£10.00 / kg'], ['Small Gulab Jamun', '£10.00 / kg'], ['Gulab Jamun', '£11.00 / kg'],
    ['Khoya Gajrella', '£11.00 / kg'], ['Rasgulla', '£11.00 / kg'], ['Cham Cham', '£12.00 / kg'],
    ['Chocolate Barfi', '£14.00 / kg'], ['Coconut Barfi', '£14.00 / kg'], ['Coconut Gulab Jaman', '£12.00 / kg'],
    ['Coconut Rasgulla', '£12.00 / kg'], ['Kalakand', '£12.00 / kg'], ['Kaju Barfi', '£14.00 / kg'],
    ['Pistachio Barfi', '£14.00 / kg'], ['Alsi di Pinni', '£14.00 / kg'], ['Khoya Barfi', '£14.00 / kg'],
    ['Milk Cake', '£14.00 / kg']
  ] },
  { id: 'roti', title: 'Roti & Paratha', items: [
    ['Roti / Chapati', '£0.50'], ['Bhature', '£0.75 †'], ['Makki Di Roti', '£1.50'],
    ['Plain Paratha', '£1.50 †'], ['Aloo Paratha', '£2.00'], ['Gobi Parantha', '£2.50'],
    ['Mix Paratha', '£2.50'], ['Paneer Paratha', '£3.00']
  ] },
  { id: 'snacks', title: 'Snacks', items: [
    ['Sirni', '£7.00 / kg'], ['Matri', '£7.00 / kg'], ['Mathia', '£7.00 / kg'], ['Badana', '£8.00 / kg']
  ] },
  { id: 'drinks', title: 'Drinks', groups: [
    { title: 'Hot Drinks', items: [['Chai', '£2.00'], ['Coffee', '£2.00']] },
    { title: 'Soft Drinks', items: [['Sweet Lassi', '£2.50'], ['Salty Lassi', '£2.50'], ['Mango Lassi', '£3.00'], ['Milk Badam', '£4.00']] }
  ] }
];

const categoryList = document.querySelector('#category-list');
const menuItems = document.querySelector('#menu-items');

function renderMenu(selectedId) {
  const selected = menu.find(category => category.id === selectedId);
  const visible = selected ? [selected] : menu;
  categoryList.querySelectorAll('button').forEach(button => {
    const active = button.dataset.category === selectedId;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  menuItems.replaceChildren();
  visible.forEach(category => {
    const section = document.createElement('section');
    section.className = 'menu-group';
    const heading = document.createElement('h4');
    heading.textContent = category.title;
    section.append(heading);
    const divider = document.createElement('div');
    divider.className = 'menu-divider';
    divider.setAttribute('aria-hidden', 'true');
    divider.textContent = '◆';
    section.append(divider);
    if (category.subtitle) {
      const subtitle = document.createElement('p');
      subtitle.className = 'menu-subtitle';
      subtitle.textContent = category.subtitle;
      section.append(subtitle);
    }
    const groups = category.groups || [{ items: category.items }];
    groups.forEach(group => {
      if (group.title) {
        const groupTitle = document.createElement('h5');
        groupTitle.textContent = group.title;
        section.append(groupTitle);
      }
      const list = document.createElement('div');
      list.className = 'item-grid';
      group.items.forEach(([name, price]) => {
        const item = document.createElement('article');
        item.className = 'menu-item featured-card';
        const itemCategory = document.createElement('span');
        const itemName = document.createElement('span');
        itemName.className = 'menu-item-name';
        const itemPrice = document.createElement('strong');
        itemCategory.textContent = category.title;
        itemName.textContent = name;
        itemPrice.textContent = price;
        item.append(itemCategory, itemName, itemPrice);
        list.append(item);
      });
      section.append(list);
    });
    menuItems.append(section);
  });
}

[{ id: 'all', title: 'View All' }, ...menu].forEach(category => {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.category = category.id;
  button.textContent = category.title;
  button.addEventListener('click', () => {
    const menuLayout = categoryList.closest('.menu-layout');
    const sidebar = categoryList.closest('.menu-sidebar');
    const content = menuItems.closest('.menu-content');
    const contentIsAboveFilters = content.getBoundingClientRect().top < sidebar.getBoundingClientRect().bottom;
    renderMenu(category.id);
    if (contentIsAboveFilters) {
      menuLayout.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start'
      });
    }
  });
  categoryList.append(button);
});
renderMenu('all');

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
function updateActiveNavigation() {
  const hash = window.location.hash || '#home';
  navigation.querySelectorAll('a[href^="#"]').forEach(link => {
    if (link.getAttribute('href') === hash) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}
window.addEventListener('hashchange', updateActiveNavigation);
updateActiveNavigation();
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !expanded);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) {
    navigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }
});

const enquiryForm = document.querySelector('#enquiry-form');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello Sati's Sweet Centre, my name is ${data.get('name')}. I'm interested in ${data.get('service')}.\n\n${data.get('message')}`;
    window.location.href = `sms:07777351616?body=${encodeURIComponent(message)}`;
  });
}
document.querySelector('#year').textContent = new Date().getFullYear();
