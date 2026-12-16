const readings=[
  [
    "El dueño de una cafetería te ha encargado Café App. Hoy basta con mostrar el menú y el horario, pero los precios cambiarán y el equipo querrá probar nuevas bebidas. Tu trabajo consiste en conservar un historial que permita entender cada decisión.|A café owner has asked you to build Café App. Today it only needs a menu and opening hours, but prices will change and the team will test new drinks. Your job is to keep a history that explains each decision.",
    "En la **terminal** podrás pulsar el comando sugerido para copiarlo, comprobar qué hace y ejecutarlo con Enter. Lee el resultado antes de continuar. Cuando una pregunta te pida interpretar la salida, selecciona una respuesta y pulsa **Comprobar respuesta**.|In the **terminal**, click a suggested command to copy it, read what it does and press Enter to run it. Read the result before continuing. When asked to interpret the output, select an answer and click **Check answer**.",
    "Si necesitas ayuda, consulta la pista o vuelve a la lectura. **Paso anterior** permite revisar un paso sin perder los siguientes. Para empezar de cero, abre **Opciones** y elige **Reiniciar unidad**.|If you need help, use a hint or review the lesson. **Previous step** lets you review a step without losing later work. To start over, open **Options** and choose **Restart unit**.",
    "Tu primer encargo es preparar la carpeta de Café App. Después recibirás dos archivos del cliente y decidirás cuál guardar en el historial.|Your first task is to prepare the Café App folder. Then the client will send two files and you will decide which one belongs in the history."
  ],
  [
    "Ya conoces el encargo de la cafetería. Antes de recibir el menú y el horario, vas a preparar la carpeta de Café App para que puedas guardar la primera versión en cuanto el cliente dé su aprobación.|Now that you know the café’s request, prepare the Café App folder before the menu and hours arrive. You will be ready to save the first version as soon as the client approves it.",
    "Un **repositorio** reúne el proyecto y su historial. Al ejecutar [git init] en la carpeta actual, Git crea una carpeta oculta llamada [.git] donde guardará esa información. Como al abrir un álbum nuevo, ya tienes dónde colocar las fotos, aunque todavía no hayas tomado ninguna.|A **repository** holds the project and its history. Running [git init] in the current folder creates a hidden [.git] directory where Git will store that information. Like opening a new photo album, you have a place for pictures before you take the first one.",
    "Si lees [Initialized empty Git repository], la operación ha funcionado. La palabra [empty] se refiere al historial. Para que aparezca la primera versión tendrás que elegir qué guardar y hacer un commit.|When you see [Initialized empty Git repository], the operation succeeded. The word [empty] refers to the history. To create the first version you still need to choose what to include and make a commit."
  ],
  [
    "El cliente acaba de enviarte dos archivos. El menú está aprobado, pero el horario todavía puede cambiar. Antes de guardar nada, necesitas comprobar qué archivos ha detectado Git.|The client has just sent two files. The menu is approved, but the opening hours may change. Before saving anything to history, check which files Git has detected.",
    "Usa [git status] para consultar el estado del proyecto sin modificarlo. Empieza por [On branch main], que indica que estás en la rama principal. Como acabas de inicializar el repositorio, también leerás [No commits yet]. Aún no hay versiones guardadas.|Use [git status] to inspect the project without changing it. Start with [On branch main], which tells you that the main branch is active. Since you just initialized the repository, you will also see [No commits yet]. No versions have been recorded.",
    "Busca ahora [Untracked files]. Ahí aparecen los archivos nuevos que Git ve en la carpeta y que todavía no has seleccionado. Compara los nombres de esa lista con los del panel **Repositorio**. En la siguiente práctica decidirás cuál incluir en la primera versión.|Now find [Untracked files]. This lists new files Git sees in the folder that you have not selected yet. Compare the names with the **Repository** panel. In the next exercise you will decide which one belongs in the first version."
  ],
  [
    "Si guardases juntos el menú y el horario, el historial incluiría una decisión que el cliente todavía no ha tomado. Git te permite preparar únicamente el archivo aprobado y seguir trabajando en el otro.|Recording the menu and the hours together would put a decision the client has yet to make into the history. Git lets you select just the approved file and keep working on the other one.",
    "Imagina que colocas en una bandeja los documentos que quieres entregar. El **área de preparación** funciona de forma parecida. Con [git add menu.txt] colocas en la bandeja una copia del menú tal como está ahora. Si lo corriges más tarde, tendrás que volver a prepararlo para incluir la corrección.|Imagine placing the documents you plan to deliver on a tray. The **staging area** works much the same way. With [git add menu.txt] you place a copy of the current menu on the tray. If you edit it later, stage the file again to include the correction.",
    "Es normal que la terminal no muestre ningún mensaje tras ejecutar add. Comprueba el resultado con [git status]. El menú debe aparecer en [Changes to be committed] y el horario debe seguir en [Untracked files].|It is normal for the terminal to stay quiet after add. Check with [git status]. The menu should appear under [Changes to be committed] while the hours stay under [Untracked files]."
  ],
  [
    "El menú está en la bandeja de preparación. Si mañana cambia, querrás poder consultar la versión que aprobó el cliente hoy. Para conservarla en el historial necesitas hacer un **commit**.|The menu is on the staging tray. If it changes tomorrow, you will want to look up the version the client approved today. To keep it in history, make a **commit**.",
    "En [git commit -m \"Add espresso menu\"], la opción [-m] introduce el mensaje que identificará el cambio. Puedes escribirlo en español. «Añadir el espresso a la carta» ayuda a tu equipo a encontrar la versión mucho más que «Cambios».|In [git commit -m \"Add espresso menu\"], the [-m] option introduces the message describing the change. “Add espresso to the menu” will make the version much easier for your team to find than “Changes”.",
    "Después de guardar, consulta [git status]. Si todavía ves hours.txt, el commit ha respetado tu selección. El horario permanece en la carpeta y podrás incorporarlo cuando tengas la confirmación del cliente.|After committing, run [git status]. If you still see hours.txt, the commit respected your selection. The hours remain in the folder and you can include them when the client confirms them."
  ],
  [
    "Un buen **commit** cuenta una historia que puedes explicar en una frase. Añadir una bebida y ampliar el horario son decisiones independientes.|A useful **commit** tells a story you can explain in one sentence. Adding a drink and extending opening hours are separate decisions.",
    "Si mañana la cafetería recupera su horario anterior, será más fácil encontrar el cambio si tiene su propio mensaje. Primero selecciona menu.txt y guarda la bebida. Después ejecuta [git add hours.txt] y describe el nuevo horario con [git commit -m \"Update hours\"].|If the café goes back to its old hours tomorrow, that change will be easier to find with its own message. Select menu.txt and record the drink first. Then run [git add hours.txt] and describe the new hours with [git commit -m \"Update hours\"].",
    "Tras el primer commit, hours.txt seguirá pendiente. Es justo lo que buscas. Solo la selección preparada entra en cada versión.|After the first commit, hours.txt will still be pending. That is exactly what you want. Each version records only the staged selection."
  ],
  [
    "El cliente quiere saber si ampliaste el horario antes o después de añadir el latte. Abrir la carta actual solo te dirá qué bebidas se sirven hoy. Para reconstruir el orden de las decisiones, consulta el **historial**.|The client wants to know whether you extended opening hours before or after adding the latte. Opening today’s menu only tells you what drinks are served now. Use the **history** to reconstruct the order of decisions.",
    "Con [git log --oneline] verás un resumen por versión. En cada línea, el código corto identifica el commit y el mensaje explica el cambio. Si ves [HEAD -> main], esa marca señala la versión actual de la rama principal.|Use [git log --oneline] to see one summary per version. On each line a short code identifies the commit and the message describes the change. The [HEAD -> main] label marks the current version on the main branch.",
    "Lee desde arriba hacia abajo. Localiza primero el mensaje del horario y después el de la bebida. Si escribiste tus propios mensajes, comprueba si otra persona podría distinguir los dos cambios sin abrir los archivos.|Start at the top and read down. Find the hours message and then the drink message. If you wrote your own messages, consider whether someone else could tell the two changes apart without opening the files."
  ],
  [
    "Mañana otra persona se encargará de la carta. Para que pueda entender tu trabajo, debe poder distinguir lo que ya está guardado de lo que todavía necesita revisión.|Someone else will handle the menu tomorrow. To understand your work, they need to distinguish what you recorded from what still needs review.",
    "Recuerda cómo resolviste el primer encargo. Consultaste la carpeta, elegiste solo el archivo aprobado y guardaste esa selección con un mensaje. Cuando llegó la segunda aprobación, pudiste crear una versión independiente.|Recall the first assignment. You inspected the folder, selected only the approved file and recorded that selection with a message. When the second approval came, you could create a separate version.",
    "En las siguientes preguntas cambia la situación. Esta vez el horario está aprobado y el menú sigue pendiente. Piensa qué incluirías en la próxima versión y cómo localizarías después el mensaje que dejaste.|The next questions reverse the situation. The hours are approved and the menu is pending. Think about what belongs in the next version and how to find your message later."
  ],
  [
    "Una **rama** es un nombre que señala una versión del proyecto. Dos ramas pueden empezar en el mismo commit y avanzar por separado.|A **branch** is a name pointing to a version of the project. Two branches can start at the same commit and move forward independently.",
    "Imagina dos marcadores en la misma página de un libro. Uno se llama main y el otro feature. Al crear feature, ambos señalan la misma página. El marcador que se moverá con tu próximo commit es el de la rama activa.|Imagine two bookmarks on the same page. One is called main and the other feature. When you create feature, both point to the same page. Your next commit moves the bookmark for the active branch.",
    "[git branch] muestra las ramas locales. El asterisco marca la activa. Prueba [git branch feature] y vuelve a consultar la lista. Verás el nombre nuevo y el asterisco seguirá junto a main.|[git branch] lists local branches. An asterisk marks the active one. Try [git branch feature] and list the branches again. The new name appears while the asterisk stays beside main."
  ],
  [
    "Ya existe una rama llamada feature. Quieres visitarla y después crear otra para probar una carta de temporada sin modificar la versión de main.|A branch called feature already exists. You want to visit it and then create another branch for a seasonal menu without changing main.",
    "Con [git switch feature] cambias a la rama existente. Vuelve con [git switch main] antes de iniciar la nueva prueba. Este paso importa porque una rama nueva empieza en el commit en el que te encuentras.|Use [git switch feature] to enter the existing branch. Return with [git switch main] before the new experiment. This matters because a new branch starts at your current commit.",
    "Para crear menu y entrar en ella en una sola operación, usa [git switch -c menu]. La opción [-c] indica que el nombre es nuevo. Comprueba la rama activa con [git status] y vuelve a main. La rama menu seguirá disponible.|To create menu and enter it in one step, use [git switch -c menu]. The [-c] option tells Git the name is new. Check the active branch with [git status] and return to main. The menu branch will still be available."
  ],
  [
    "Es habitual encontrar **git checkout** en tutoriales antiguos. Cuando le pasas el nombre de una rama existente, puedes usarlo para cambiar a esa rama.|You will often see **git checkout** in older tutorials. Given an existing branch name, it can switch you to that branch.",
    "En esta práctica ya existen main y menu. Compruébalo con [git branch]. Para pasar a menu puedes usar [git checkout menu] o [git switch menu]. Basta con ejecutar uno de los dos.|Both main and menu already exist here. Check with [git branch]. To move to menu, either [git checkout menu] or [git switch menu] works. You only need one.",
    "Prueba checkout para entrar y switch para volver. Fíjate en el asterisco de la lista de ramas para comprobar el resultado.|Use checkout to enter and switch to return. Watch the asterisk in the branch list to verify the result."
  ],
  [
    "Una **fusión** incorpora el trabajo de otra rama a la rama activa. Antes de empezar, decide cuál debe recibir los cambios.|A **merge** brings another branch’s work into the active branch. Decide which branch should receive the changes before you start.",
    "El latte ya está en menu. Para incorporarlo a la carta principal, comprueba con [git status] que estás en main y ejecuta [git merge menu]. El nombre que escribes después de merge identifica de dónde viene el trabajo.|The latte is already on menu. To add it to the main menu, check that [git status] shows main, then run [git merge menu]. The name after merge identifies the source of the work.",
    "Como main no ha cambiado desde que se creó menu, Git puede adelantar su marcador hasta el commit del latte. Eso significa [Fast-forward]. Con [git log --oneline] verás ese commit en main.|Since main has not changed since menu branched off, Git can move its bookmark forward to the latte commit. That is what [Fast-forward] means. Check [git log --oneline] to see the commit on main."
  ],
  [
    "Un **conflicto** aparece cuando Git necesita que alguien decida cómo combinar cambios. Aquí dos personas han escrito mensajes distintos en la misma línea del anuncio.|A **conflict** occurs when Git needs someone to decide how changes fit together. Here two people wrote different messages on the same line of the announcement.",
    "En banner.txt, el bloque empieza con [<<<<<<<]. La primera versión dice que se aceptan pedidos. Tras [=======] aparece la otra, que anuncia la degustación. [>>>>>>>] marca el final. Esas marcas sirven para orientarte y deben desaparecer del anuncio.|In banner.txt, the block begins with [<<<<<<<]. The first version says orders are open. After [=======] comes the other version, announcing the tasting. [>>>>>>>] marks the end. These markers help you read the conflict and must be removed from the announcement.",
    "Las dos noticias siguen vigentes. Elige cómo conservarlas y revisa la propuesta del editor. Cuando las dos líneas sean correctas, guarda el archivo, prepara la resolución con [git add banner.txt] y termina con [git commit -m \"Merge banner updates\"].|Both announcements are still true. Decide how to keep them and review the editor’s suggestion. Once both lines are correct, save the file, stage the resolution with [git add banner.txt] and finish with [git commit -m \"Merge banner updates\"]."
  ],
  [
    "Si el equipo ya tiene un proyecto, **clonar** te permite trabajar en tu propia copia y consultar las decisiones anteriores.|When your team already has a project, **cloning** gives you a working copy and access to earlier decisions.",
    "En [git clone https://example.org/cafe.git .], la dirección indica de dónde viene el proyecto. El punto final significa «aquí», en la carpeta vacía actual. La dirección del ejemplo es ficticia y el simulador ya tiene los datos.|In [git clone https://example.org/cafe.git .], the address tells Git where the project comes from. The final dot means “here”, in the current empty folder. This address is fictional and the simulator already has the data.",
    "Git llama [origin] a la conexión con el repositorio de origen. Revisa [git status] y después [git log --oneline]. Encontrarás el commit inicial de Café App aunque tú todavía no hayas guardado nada.|Git names the connection to the source repository [origin]. Check [git status] and then [git log --oneline]. You will find the first Café App commit even though you have not made a commit yourself."
  ],
  [
    "Trabajas en una copia del proyecto del equipo. Han pedido añadir un latte y el archivo ya está editado. Tu responsabilidad es dejar un cambio que otra persona pueda identificar en el historial de main.|You are working in a copy of the team project. A latte was requested and the file is already edited. Your job is to leave a change another developer can identify in the history of main.",
    "Antes de escribir, piensa qué quieres comprobar en cada momento. ¿En qué rama estás? ¿En cuál quieres guardar el cambio? ¿Qué rama debe recibirlo cuando esté listo? En este caso puedes llevar la edición pendiente a una rama nueva que nace del mismo commit.|Before typing, consider what to check at each point. Which branch is active? Where should you record the change? Which branch should receive it when ready? Here you can carry the pending edit to a new branch starting at the same commit.",
    "Elige un mensaje que reconozcas después. Al terminar, busca ese mensaje en el historial de la rama principal. Si aparece allí, tendrás una prueba de que el trabajo llegó a su destino.|Choose a message you will recognize. When you finish, look for it in the main branch history. Finding it there confirms that the work reached its destination."
  ],
  [
    "**git diff** te permite ver qué líneas cambiaste en la copia de trabajo desde la última vez que preparaste el archivo.|**git diff** shows which lines in the working copy have changed since you last staged the file.",
    "Imagina que sustituyes té por café. En la comparación verías [-Tea] y [+Coffee]. El signo menos marca la línea retirada y el signo más indica la añadida. Las primeras líneas con [---] y [+++] identifican los archivos comparados.|Imagine replacing tea with coffee. You would see [-Tea] and [+Coffee]. A minus marks a removed line and a plus marks an added one. The first lines with [---] and [+++] identify the compared files.",
    "En la terminal de Café App, busca la línea añadida debajo de la cabecera que empieza por [@@]. Esa línea te dirá qué bebida incorporó la IA.|In Café App’s terminal, look for the added line below the header starting with [@@]. It tells you which drink AI added."
  ],
  [
    "**git diff --cached** responde a una pregunta concreta. Si hicieras un commit ahora, ¿qué cambiaría respecto al último?|**git diff --cached** answers a specific question. If you committed now, what would change compared with the last commit?",
    "Vuelve a imaginar la bandeja de preparación. [git diff] compara lo que tienes en la mesa con la bandeja. [git diff --cached] compara el contenido de la bandeja con la última foto guardada.|Picture the staging tray again. [git diff] compares what is on your desk with the tray. [git diff --cached] compares the tray with the last saved photo.",
    "Prepara menu.txt. Aunque ya no haya diferencias entre la mesa y la bandeja, la bebida nueva sí aparecerá al comparar la bandeja con el último commit.|Stage menu.txt. Even if your desk and the tray now match, the new drink will appear when you compare the tray with the last commit."
  ],
  [
    "Si seleccionaste un archivo por error, puedes **retirarlo de la preparación** y seguir editándolo.|If you selected a file by mistake, you can **unstage it** and keep editing it.",
    "El nuevo horario todavía necesita aprobación. Con [git restore --staged hours.txt] recuperas en la bandeja la versión del último commit. El archivo que estás editando conserva el horario nuevo.|The new hours still need approval. With [git restore --staged hours.txt], the tray gets the version from the last commit. Your working file keeps the new hours.",
    "Compara las dos salidas de [git status]. El archivo pasará de [Changes to be committed] a [Changes not staged for commit]. Eso confirma que conservas la edición fuera del próximo commit.|Compare the two [git status] results. The file moves from [Changes to be committed] to [Changes not staged for commit]. You kept the edit outside the next commit."
  ],
  [
    "**git restore hours.txt** sustituye el contenido de trabajo por la versión preparada. En un repositorio real puedes perder ediciones sin guardar en Git.|**git restore hours.txt** replaces working content with the staged version. In a real repository you can lose edits that Git has not recorded.",
    "La cafetería sigue cerrando a las 17. Alguien cambió el cierre a las 18 y todavía no preparó esa edición. Comprueba con [git diff] que ese es el único cambio que vas a descartar.|The café still closes at 17:00. Someone changed closing time to 18:00 and has yet to stage it. Use [git diff] to verify this is the only edit you are about to discard.",
    "En este caso la selección aún coincide con el último commit. Al restaurar el archivo, volverás a ver el horario anterior. Si quisieras conservar la edición, tendrías que detenerte antes de ejecutar el comando.|Here the staged version still matches the last commit. Restoring the file brings back the old hours. If you wanted to keep the edit, you would stop before running the command."
  ],
  [
    "Un commit queda registrado en tu copia **local**. Para compartirlo con el equipo puedes enviarlo a un repositorio **remoto**.|A commit is recorded in your **local** copy. To share it with teammates, send it to a **remote** repository.",
    "En esta práctica la rama menu ya está vinculada a [origin/menu]. Es como tener la dirección del destinatario escrita en el sobre. Si [git status] indica [ahead] por un commit, tienes una versión que aún falta enviar.|Here the menu branch already tracks [origin/menu]. Think of an envelope with the address filled in. If [git status] says you are one commit [ahead], you have one version left to send.",
    "Usa [git push] y observa [menu -> menu]. El cambio llega a la rama menu del remoto. Para incorporarlo a main haría falta una integración posterior.|Run [git push] and look for [menu -> menu]. The change reaches the remote menu branch. Integrating it into main would be a separate step."
  ],
  [
    "**git pull** trae los cambios del repositorio remoto e intenta integrarlos en tu rama activa.|**git pull** fetches remote changes and tries to integrate them into your active branch.",
    "Un compañero ha añadido el latte. En este ejercicio [git status] indica [behind] porque tu copia conoce la nueva versión remota y todavía le falta ese commit. Tus archivos están limpios y no has creado commits propios desde entonces.|A teammate added the latte. In this exercise [git status] says [behind] because your copy knows about the new remote version but lacks that commit on its local branch. Your files are clean and you have made no commits of your own since then.",
    "Al ejecutar [git pull], Git puede avanzar directamente. Busca [Fast-forward] y comprueba con [git log --oneline] que aparece el mensaje del compañero.|When you run [git pull], Git can move straight ahead. Look for [Fast-forward] and check [git log --oneline] for your teammate’s message."
  ],
  [
    "**git stash** te permite apartar temporalmente cambios en archivos que Git ya conoce. Es útil cuando necesitas interrumpir una tarea a medias.|**git stash** lets you set aside edits to files Git already tracks. It helps when you need to pause unfinished work.",
    "Imagina que guardas el borrador del menú en un cajón para despejar la mesa. Después de [git stash], [git status] mostrará la copia de trabajo limpia. Tu borrador sigue en el cajón.|Imagine putting the draft menu in a drawer to clear your desk. After [git stash], [git status] shows a clean working copy. The draft is still in the drawer.",
    "Cuando vuelvas, [git stash pop] recupera la última entrada y la retira del cajón si se aplica correctamente. Usa [git diff] para comprobar que la bebida vuelve a aparecer como una edición pendiente.|When you return, [git stash pop] restores the latest entry and removes it from the drawer if successful. Run [git diff] to confirm the drink is back as a pending edit."
  ],
  [
    "**git revert** crea una versión nueva que compensa un cambio anterior. El historial conserva tanto el cambio inicial como la corrección.|**git revert** creates a new version that reverses an earlier change. History keeps both the original change and its correction.",
    "Piensa en una caja registradora. Si cobras dos veces una bebida, registras una devolución. Así queda constancia del cobro y de cómo lo corregiste. En Café App harás algo parecido con el último commit.|Think of a cash register. If you charge twice for a drink, you record a refund. The original charge and the correction both remain visible. Here you will do something similar with the latest commit.",
    "Comprueba primero con [git log --oneline] que el último commit añadió el latte. En [git revert --no-edit HEAD], [HEAD] identifica la versión actual y [--no-edit] acepta el mensaje propuesto. Al revisar el historial verás la corrección encima del cambio original.|First check [git log --oneline] to confirm the latest commit added the latte. In [git revert --no-edit HEAD], [HEAD] identifies the current version and [--no-edit] accepts the proposed message. In the history, the correction appears above the original change."
  ]
]
function prose(line){
 return esc(t(line)).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]/g,'<code>$1</code>')
}
function reading(el,i,u,warning){
 const [lead,first,...more]=readings[i]
 const picture=i===0||i===14?'<img src="'+(i===0?0:11)+'.png" alt="'+t('El equipo organiza los cambios del proyecto.|The team organizes project changes.')+'">':''
 const title=u.name
 const label=i===0?'Comenzar ejercicios|Start exercises':'Continuar|Continue'
 const mission=i===0?'':'<h2>'+t('Tu misión|Your mission')+'</h2><p>'+t(u.goal)+'</p>'
 const body='<article class="lpread"><h1>'+u.id+' '+t(title)+'</h1><p>'+prose(lead)+'</p>'+picture+'<h2>'+t(i===0?'Cómo practicar|How to practice':'Recuerda|Remember')+'</h2><p>'+prose(first)+'</p>'+more.map(x=>'<p>'+prose(x)+'</p>').join('')+mission+'<button class="primary" id="begin">'+t(label)+'</button></article>'
 el.innerHTML=warning+lessonShell(i,body)
 bindLesson(i)
 $('#begin').onclick=()=>{if(i===0){state[0]=['guide'];save();location.hash='#01.0';return}activeLesson=i;draw();scrollTo(0,0)}
}
function explain(i,k,list){
 const c=list[k-1],s=units[i].steps[k-1]
 if(c==='git status'){
 const {r}=replay(i,list.slice(0,k))
 if(i===2)return t('Git muestra el estado de la carpeta. Busca la sección Untracked files para identificar los archivos nuevos.|Git shows the folder status. Find Untracked files to identify new files.')
 if(i===3)return t('menu.txt está preparado. hours.txt queda fuera de la primera versión.|menu.txt is staged. hours.txt stays out of the first version.')
 if(i===5)return t('El menú aparece como modificado y el horario como archivo nuevo. Puedes prepararlos por separado.|The menu is modified and the hours file is new. You can stage them separately.')
 if(i===4)return t('El menú ya forma parte del historial. El horario sigue pendiente de aprobación.|The menu is in the history. The hours still await approval.')
 if(r.unborn)return t('El repositorio está listo y aún no contiene commits.|The repository is ready and has no commits yet.')
 const first=t('Estás en la rama |You are on branch ')+r.branch+'. '
 if(r.up[r.branch]&&r.remote[r.up[r.branch]]!==current(r).id)return first+t(i===19?'Tienes un commit local pendiente de enviar.|One local commit is ready to send.':'Hay un commit remoto pendiente de integrar.|One remote commit is waiting to be integrated.')
 if(!same(r.idx,current(r).tree))return first+t('hours.txt está preparado para el próximo commit.|hours.txt is staged for the next commit.')
 return first+t(dirty(r)?'Hay ediciones sin preparar. Busca los nombres junto a “modified”.|You have unstaged edits. Look for filenames beside “modified”.':'Tu copia de trabajo está limpia y no quedan cambios por guardar.|Your working copy is clean. There are no pending edits.')
 }
 if(c==='git branch')return t('El asterisco señala la rama activa, |The asterisk marks the active branch, ')+replay(i,list.slice(0,k)).r.branch+'.'
 if(c==='git switch main'&&i===9&&k===2)return t('Estás de nuevo en main. La próxima rama partirá de aquí.|You are back on main. Your next branch will start here.')
 if(c==='git switch feature')return t('feature es ahora la rama activa.|feature is now the active branch.')
 if(c.startsWith('git commit'))return t('Git registró la selección en un nuevo commit local. El código corto identifica la versión.|Git recorded the staged content in a new local commit. The short code identifies that version.')
 if(c.startsWith('git add'))return t('Git preparó el contenido de |Git staged the contents of ')+c.slice(8)+t('. Es normal que la terminal no muestre ningún mensaje.|. It is normal for the terminal to show no message.')
 if(c==='git merge menu')return t('Fast-forward indica que main ha avanzado hasta el commit de menu.|Fast-forward means main moved to the commit on menu.')
 if(c==='git log --oneline')return t('La primera línea muestra el commit más reciente de esta rama. El texto junto al identificador describe el cambio.|The top line shows this branch’s latest commit. Its message describes the change.')
 if(c==='edit')return t('El anuncio conserva las dos novedades y ya no contiene marcas de conflicto.|The announcement keeps both updates and contains no conflict markers.')
 const outcomes={
 'git init':'Git ya está activo. El repositorio está vacío porque aún no has recibido los archivos ni guardado una versión. El menú y el horario llegan en el siguiente paso.|Git is ready. The repository is empty because you have not received any files or recorded a version yet. The menu and hours arrive next.',
 'git clone https://example.org/cafe.git .':'La copia ya contiene los archivos de Café App. Busca menu.txt en el panel Repositorio.|Your copy now contains the Café App files. Look for menu.txt in the Repository panel.',
 'git branch feature':'La nueva rama ya existe. Git no imprime una confirmación al crearla. Comprueba en la lista cuál sigue activa.|The new branch exists. Git prints no confirmation when creating it. Check the list to see which branch is active.',
 'git switch -c menu':'Git creó menu y te situó en ella. Los próximos commits se guardarán en esa rama.|Git created menu and switched to it. Your next commits will go there.',
 'git checkout menu':'Ahora estás en menu. El encabezado de la terminal muestra la rama activa.|You are on menu now. The terminal header shows the active branch.',
 'git switch main':'Has vuelto a main. El trabajo guardado en menu sigue en esa rama.|You are back on main. The work recorded on menu is still there.',
 'git diff':'La comparación muestra las ediciones pendientes. Fíjate en las líneas con un único signo + o −.|The comparison shows unstaged edits. Look for lines with a single + or −.',
 'git diff --cached':'La línea +Latte confirma que la nueva bebida entrará en el siguiente commit.|The +Latte line confirms the new drink will be in your next commit.',
 'git restore --staged hours.txt':'El horario ha salido de la selección. Tu copia de trabajo conserva la edición.|The hours are no longer staged. Your working copy keeps the edit.',
 'git restore hours.txt':'El archivo vuelve a indicar que la cafetería cierra a las 17. Puedes comprobarlo en Repositorio.|The file shows the café closing at 17:00 again. Check it in Repository.',
 'git push':'La rama menu del remoto ya tiene el commit del latte. La rama main sigue igual.|The remote menu branch now has the latte commit. The main branch is unchanged.',
 'git pull':'Tu rama local avanzó hasta la versión del equipo. Busca el mensaje del nuevo commit en el historial.|Your local branch advanced to the team’s version. Find the new commit message in the history.',
 'git stash':'Git apartó el borrador del menú. La edición está guardada temporalmente.|Git set aside the draft menu. The edit is temporarily stored.',
 'git stash pop':'El borrador ha vuelto a la copia de trabajo. Ahora puedes revisar sus líneas.|Your draft is back in the working copy. You can now inspect its lines.',
 'git revert --no-edit HEAD':'Git creó un commit que retira el latte del menú. El cambio original sigue en el historial.|Git created a commit removing the latte from the menu. The original change remains in the history.'
 }
 return t(outcomes[c]||s[2])
}
