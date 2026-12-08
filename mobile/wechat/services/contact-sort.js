(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.sortDollContacts = factory();
})(typeof window === 'object' ? window : this, function () {
  const letters = 'ABCDEFGHJKLMNOPQRSTWXYZ';
  const boundaries = Array.from('阿八擦搭蛾发噶哈击喀垃妈拿哦啪七然撒他挖昔压匝');
  const collator = typeof Intl !== 'undefined' && typeof Intl.Collator === 'function'
    ? new Intl.Collator('zh-Hans-CN-u-co-pinyin') : null;
  const compare = (left, right) => collator ? collator.compare(left, right) : left.localeCompare(right, 'zh-CN');
  function initial(name) {
    const first = Array.from(name.trim())[0] || '';
    if (/^[a-z]$/i.test(first)) return first.toUpperCase();
    if (!/^[\u3400-\u9fff]$/.test(first)) return '#';
    for (let index = boundaries.length - 1; index >= 0; index--) {
      if (compare(first, boundaries[index]) >= 0) return letters[index];
    }
    return 'A';
  }
  return (people, filter = '') => {
    const query = filter.trim().toLowerCase();
    const groups = new Map();
    const entries = people.map(person => ({ ...person, label: person.remark || person.label || person.display_name || person.name || '' }));
    entries.filter(person => !query || (person.label + ' ' + (person.name || '')).toLowerCase().includes(query))
      .sort((a, b) => compare(a.label, b.label)).forEach(person => {
        const title = initial(person.label);
        if (!groups.has(title)) groups.set(title, []);
        groups.get(title).push(person);
      });
    return [...groups.keys()].sort((a, b) => a === '#' ? 1 : b === '#' ? -1 : a.localeCompare(b))
      .map(title => ({ title, people: groups.get(title) }));
  };
});
