import re

with open('/Users/wacai/Downloads/inkos/packages/studio/dist/assets/index-C5ogbYSH.js', 'r', encoding='utf-8') as f:
    content = f.read()

# 找到系统板块和工具板块的代码并删除
pattern = r'C\.jsxs\("div",\{children:\[C\.jsx\("div",\{className:"px-3 mb-3",children:C\.jsx\("span",\{className:"text-\[11px\] uppercase tracking-widest text-muted-foreground font-bold",children:n\("nav\.system"\)\}\)\}\),C\.jsxs\("div",\{className:"space-y-1",children:\[C\.jsx\(Eu,\{label:n\("create\.genre"\),icon:C\.jsx\(Vte,\{size:16\}\),active:t==="genres",onClick:e\.toGenres\}\),C\.jsx\(Eu,\{label:n\("nav\.config"\),icon:C\.jsx\(ID,\{size:16\}\),active:t==="services",onClick:e\.toServices\}\),C\.jsx\(Eu,\{label:n\("nav\.logs"\),icon:C\.jsx\(tne,\{size:16\}\),active:t==="logs",onClick:e\.toLogs\}\)\]\}\)\]\}\),C\.jsxs\("div",\{children:\[C\.jsx\("div",\{className:"px-3 mb-3",children:C\.jsx\("span",\{className:"text-\[11px\] uppercase tracking-widest text-muted-foreground font-bold",children:n\("nav\.tools"\)\}\)\}\),C\.jsxs\("div",\{className:"space-y-1",children:\[C\.jsx\(Eu,\{label:n\("nav\.style"\),icon:C\.jsx\(PD,\{size:16\}\),active:t==="style",onClick:e\.toStyle\}\),C\.jsx\(Eu,\{label:n\("nav\.import"\),icon:C\.jsx\(CT,\{size:16\}\),active:t==="import",onClick:e\.toImport\}\),C\.jsx\(Eu,\{label:n\("nav\.radar"\),icon:C\.jsx\(mS,\{size:16\}\),active:t==="radar",onClick:e\.toRadar\}\),C\.jsx\(Eu,\{label:n\("nav\.doctor"\),icon:C\.jsx\(DD,\{size:16\}\),active:t==="doctor",onClick:e\.toDoctor\}\)\]\}\)\]\}\)'

content = re.sub(pattern, '', content)

with open('/Users/wacai/Downloads/inkos/packages/studio/dist/assets/index-C5ogbYSH.js', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done!')
