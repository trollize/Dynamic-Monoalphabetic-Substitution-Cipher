var syfer=e=>{var c,i=[...new Set(e)].sort(),o='';for(c of e)o+=i[i.length-1-i.indexOf(c)];return o}

console.log(syfer('Can you decode this cipher?')); // => tshy e?yporepoyCniayridnocu
console.log(syfer('tshy e?yporepoyCniayridnocu')); // => Can you decode this cipher?
