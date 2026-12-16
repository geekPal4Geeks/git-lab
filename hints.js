function stepHint(i,k,cmd){
 const prompts={
 '2.1':'Busca «Untracked files» en la terminal. Lee los nombres que aparecen debajo de la línea entre paréntesis.|Find “Untracked files” in the terminal. Read the names below the line in parentheses.',
 '6.1':'Localiza HEAD en la salida de git log. Señala la versión en la que estás ahora.|Find HEAD in the git log output. It marks the current version.',
 '7.0':'Piensa qué documento consultarías para saber a qué hora abre la cafetería. Escribe su nombre después de git add.|Which file tells customers when the café opens? Its name goes after git add.',
 '7.1':'Imagina la bandeja de preparación. ¿Qué documentos colocaste en ella con git add?|Picture the staging tray. Which documents did you put there with git add?',
 '7.2':'Necesitas leer mensajes de versiones ya guardadas. Busca la opción que muestra una línea por versión.|You need messages from recorded versions. Look for the option that shows one line per version.',
 '8.3':'En la última lista de ramas, busca el asterisco. ¿A qué nombre acompaña?|Find the asterisk in the latest branch list. Which name is beside it?',
 '12.0':'Lee los dos anuncios. Uno habla de pedidos y el otro de degustaciones. ¿Qué opción evita perder información?|Read both announcements. One mentions orders and the other tasting. Which option keeps all the information?',
 '12.1':'Compara cada línea con el ejemplo. Si una sigue pendiente, revisa las mayúsculas, los espacios y las marcas del conflicto.|Compare each line with the example. For a pending check, look at capitalization, spaces and conflict markers.',
 '14.7':'Busca las etiquetas junto al último commit en git log. ¿Qué ramas señalan esa misma versión?|Look at the labels beside the latest commit in git log. Which branches point to that version?',
 '15.1':'Busca una línea con un solo + debajo de @@. Las tres cruces de la cabecera indican el nombre del archivo.|Look for a single + below @@. The three plus signs in the header identify the file.'
 }
 const hints={
 'git branch':k?'Repite git branch sin añadir nombres. Compara la posición del asterisco con la lista anterior.|Run git branch again without a name. Compare the asterisk with the previous list.':'Escribe git branch sin añadir un nombre para listar las ramas. El asterisco identifica la activa.|Type git branch without a name to list branches. The asterisk marks the active one.',
 'git branch feature':'Para crear una rama sin cambiarte, añade el nombre feature después de git branch.|To create a branch without switching, put feature after git branch.',
 'git switch main':'main ya existe. Usa git switch seguido de la rama a la que quieres volver.|main already exists. Use git switch followed by the branch you want to return to.',
 'git switch feature':'La rama feature ya existe. Escribe su nombre después de git switch.|The feature branch exists. Put its name after git switch.',
 'git switch -c menu':'Necesitas crear una rama al entrar en ella. Usa git switch con la opción -c antes del nombre menu.|Create the branch as you switch to it. Use git switch with -c before menu.',
 'git checkout menu':'Prueba la forma tradicional. Después de git checkout escribe el nombre de la rama del menú.|Use the older form. Follow git checkout with the menu branch name.',
 'git status':i===11?'Ejecuta git status y lee On branch. Antes de integrar, comprueba que la rama activa es main.|Run git status and read On branch. Make sure main is active before merging.':'Usa git status y lee la primera línea para identificar dónde estás trabajando.|Use git status and check the first line to identify your working branch.',
 'git merge menu':'Ya estás en la rama que recibe el cambio. Después de git merge escribe la rama que contiene la bebida.|You are on the receiving branch. After git merge name the branch containing the drink.',
 'git log --oneline':'Usa git log con --oneline para localizar el mensaje entre las versiones guardadas.|Use git log with --oneline to find the message in the history.',
 'git clone https://example.org/cafe.git .':'Después de git clone escribe https://example.org/cafe.git y, tras un espacio, un punto para usar la carpeta actual.|After git clone enter https://example.org/cafe.git followed by a space and a dot for the current directory.'
 }
 if(cmd.startsWith('git commit'))return t('Escribe git commit -m y describe el cambio entre comillas. Puedes usar tus propias palabras.|Type git commit -m and describe the change in quotes. Use your own words.')
 if(cmd.startsWith('git add'))return t('Usa git add seguido del nombre del archivo que acabas de revisar. Puedes consultarlo en Repositorio.|Use git add followed by the file you reviewed. Check its name in Repository.')
 return t(prompts[i+'.'+k]||hints[cmd]||units[i].steps[k][2])
}
