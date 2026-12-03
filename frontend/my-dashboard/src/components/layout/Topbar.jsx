import React from 'react';
import { Search, Bell } from 'lucide-react';

export default function Topbar({ onSearch }) {
  return (
    <header className="h-16 bg-[#1a1d3a] rounded-xl px-5 flex items-center justify-between border border-slate-800/60">
      <div className="flex items-center gap-3 w-full max-w-md">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => onSearch?.(e.target.value)}
          className="bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none w-full"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-white transition">
          <Bell size={19} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="User avatar"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}

/*
<div class="search-container" style="position: relative; width: 250px;">
  <input type="text" id="search-input" placeholder="Search Pokémon..." autocomplete="off" />
  <ul id="suggestions" style="list-style: none; padding: 0; margin: 0; border: 1px solid #ccc; position: absolute; width: 100%; background: white;"></ul>
</div>

<script>
  let allPokemon = [];
  const input = document.getElementById('search-input');
  const suggestions = document.getElementById('suggestions');

  // 1. Fetch all Pokémon names once on page load
  fetch('https://pokeapi.co')
    .then(res => res.json())
    .then(data => {
      allPokemon = data.results.map(p => p.name);
    });

  // 2. Filter as the user types (before pressing Enter)
  input.addEventListener('input', () => {
    const query = input.value.toLowerCase().trim();
    suggestions.innerHTML = ''; // Clear old results

    if (!query) return;

    // Match names that include the typed letters (limit to top 8)
    const matches = allPokemon
      .filter(name => name.includes(query))
      .slice(0, 8);

    // 3. Display clickable options
    matches.forEach(name => {
      const li = document.createElement('li');
      li.textContent = name;
      li.style.padding = '8px';
      li.style.cursor = 'pointer';

      li.addEventListener('click', () => {
        input.value = name;
        suggestions.innerHTML = '';
        // Trigger your function to load that Pokémon's details here
      });

      suggestions.appendChild(li);
    });
  });
</script>

*/ 