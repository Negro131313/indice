// BANCO DE ORACIONES
// Para agregar una oración, copia este bloque antes del corchete final "];"
// y pon una coma después del bloque anterior:
//
//   { chino: "我喜欢喝茶。", correcta: 0, opciones: [
//     "Me gusta beber té.",        // A = 0
//     "Opción incorrecta 1",       // S = 1
//     "Opción incorrecta 2",       // D = 2
//     "Opción incorrecta 3" ] }    // F = 3

const bancoOraciones = [
  { chino: "周末我想去咖啡店喝杯咖啡。", correcta: 0, opciones: [
    "El fin de semana quiero ir a la cafetería a tomar una taza de café.",
    "Mañana voy a estudiar chino en la biblioteca.",
    "Me gusta mucho escuchar esta canción por la noche.",
    "¿Cuánto cuesta esta camisa en el supermercado?" ] },
  { chino: "请问，地铁站在哪里？", correcta: 1, opciones: [
    "Por favor, habla un poco más despacio.",
    "Disculpa, ¿dónde está la estación de metro?",
    "¿Qué planes tienes para hacer hoy?",
    "Nos vemos mañana en la entrada de la escuela." ] },
  { chino: "我听不懂，请说慢一点。", correcta: 2, opciones: [
    "Estoy muy feliz de conocerte hoy.",
    "No quiero desvelarme esta noche.",
    "No entiendo, por favor habla un poco más lento.",
    "El clima de hoy es sumamente bueno." ] },
  { chino: "这首歌非常好听。", correcta: 3, opciones: [
    "Esta comida está muy deliciosa.",
    "Este libro es demasiado difícil.",
    "Esa ropa es un poco cara.",
    "Esta canción suena muy bien." ] },
  { chino: "昨天晚上我熬夜学习中文了。", correcta: 0, opciones: [
    "Anoche me desvelé estudiando chino.",
    "Ayer fui al supermercado a comprar galletas.",
    "Mañana por la mañana iré al salón de clases.",
    "Hoy no tengo ganas de salir a caminar." ] },
  { chino: "很高兴认识你！", correcta: 1, opciones: [
    "¡Muchas gracias por tu ayuda!",
    "¡Mucho gusto en conocerte!",
    "¡Te deseo un buen viaje!",
    "¡Nos vemos la próxima semana!" ] },
  { chino: "今天天气很好，我们一起走吧。", correcta: 2, opciones: [
    "Hoy hace mucho frío, quédate en casa.",
    "Mañana va a llover, lleva un paraguas.",
    "Hoy hace muy buen clima, vámonos juntos.",
    "Ahora estoy ocupado, hablemos más tarde." ] },
  { chino: "请问这个东西多少钱？", correcta: 3, opciones: [
    "¿Dónde compraste estas galletas?",
    "¿De quién es esta camisa blanca?",
    "¿Qué hora es en este momento?",
    "Disculpa, ¿cuánto cuesta esta cosa?" ] },
  { chino: "我现在想去超市买点饼干。", correcta: 0, opciones: [
    "Ahora quiero ir al supermercado a comprar unas galletas.",
    "Estoy en el salón esperando al profesor.",
    "Ayer compré una camisa nueva en la tienda.",
    "Vamos a tomar un café después de clases." ] },
  { chino: "明天见！", correcta: 1, opciones: [
    "¡Buen provecho!",
    "¡Nos vemos mañana!",
    "¡Buenas noches!",
    "¡Hasta luego!" ] },
      { chino: "我没有办法帮你。", correcta: 0, opciones: [
    "No tengo manera de ayudarte.",
    "No quiero ir al supermercado hoy.",
    "No entiendo lo que estás diciendo.",
    "No tengo tiempo para estudiar chino." ] },
  { chino: "你有什么好办法吗？", correcta: 1, opciones: [
    "¿Dónde compraste esa camisa nueva?",
    "¿Tienes alguna buena idea o solución?",
    "¿Qué planes tienes para el fin de semana?",
    "¿Cuánto cuesta una taza de café aquí?" ] },
  { chino: "这个问题一定有办法解决。", correcta: 2, opciones: [
    "Esta canción suena realmente muy bien.",
    "Anoche me desvelé haciendo la tarea.",
    "Este problema seguro tiene forma de resolverse.",
    "Mañana vamos juntos a la estación de metro." ] },
  { chino: "真没办法，今天下雨了。", correcta: 3, opciones: [
    "Qué alegría poder conocerte hoy.",
    "Por favor, habla un poco más despacio.",
    "El clima de hoy está demasiado caluroso.",
    "Ni modo, no hay remedio, hoy llovió." ] },
  { chino: "我们一起想个办法吧。", correcta: 0, opciones: [
    "Pensemos juntos en una solución.",
    "Vayamos a comprar galletas al súper.",
    "Tomemos un café antes de entrar a clase.",
    "Estudiemos estas palabras nuevas mañana." ] },
  { chino: "现在没有别的办法了。", correcta: 1, opciones: [
    "Ahora mismo voy camino a mi casa.",
    "Por ahora ya no queda otra opción.",
    "Todavía no he desayunado nada hoy.",
    "Ayer compré un libro muy interesante." ] },
  { chino: "他总是能想到好办法。", correcta: 2, opciones: [
    "Él siempre llega temprano al salón de clases.",
    "Él nunca toma café por las noches.",
    "Él siempre logra pensar en buenas soluciones.",
    "Él habla chino sumamente rápido." ] },
  { chino: "我没有办法去参加明天的聚会。", correcta: 3, opciones: [
    "No tengo ganas de salir a caminar hoy.",
    "No sé dónde queda esa cafetería.",
    "No puedo recordar el nombre de esta canción.",
    "No tengo manera de ir a la fiesta de mañana." ] },
  { chino: "这是一个很聪明的办法。", correcta: 0, opciones: [
    "Este es un método muy inteligente.",
    "Esta es una camisa bastante cara.",
    "Ese es un restaurante muy famoso.",
    "Aquel es el metro más rápido de la ciudad." ] },
  { chino: "别着急，总会有办法的。", correcta: 1, opciones: [
    "No te desveles demasiado esta noche.",
    "No te preocupes, siempre habrá alguna solución.",
    "No compres tantas cosas en la tienda.",
    "No hables tan rápido, por favor." ] },
      { chino: "今天天气比较冷。", correcta: 0, opciones: [
    "Hoy el clima está bastante frío.",
    "Mañana vamos a ir al supermercado.",
    "Esta canción suena demasiado fuerte.",
    "Ayer compré una camisa muy barata." ] },
  { chino: "我觉得汉语比较难。", correcta: 1, opciones: [
    "Me gusta mucho tomar café por la mañana.",
    "Creo que el idioma chino es relativamente difícil.",
    "No tengo tiempo para ir a la biblioteca hoy.",
    "El metro está muy lejos de mi casa." ] },
  { chino: "这家店的咖啡比较好喝。", correcta: 2, opciones: [
    "Las galletas de esta tienda son muy caras.",
    "El salón de clases está en el segundo piso.",
    "El café de esta tienda está bastante rico.",
    "Anoche me desvelé viendo una película." ] },
  { chino: "他平时比较喜欢运动。", correcta: 3, opciones: [
    "Él siempre llega tarde a la escuela.",
    "Él no sabe dónde está la estación de tren.",
    "Él quiere comprar un libro nuevo mañana.",
    "A él normalmente le gusta bastante hacer ejercicio." ] },
  { chino: "周末我比较忙，没有时间。", correcta: 0, opciones: [
    "El fin de semana estoy bastante ocupado, no tengo tiempo.",
    "El lunes pasado fui a visitar a un amigo.",
    "Esta noche quiero descansar temprano en casa.",
    "Por favor, habla un poco más lento." ] },
  { chino: "这件白色的衬衫比较便宜。", correcta: 1, opciones: [
    "Ese teléfono negro es demasiado viejo.",
    "Esta camisa blanca es relativamente barata.",
    "Aquella cafetería abre muy temprano.",
    "Esta comida está un poco salada." ] },
  { chino: "你比较喜欢哪一种？", correcta: 2, opciones: [
    "¿A qué hora vas a salir de trabajar?",
    "¿Dónde pusiste las llaves de la casa?",
    "¿Cuál tipo prefieres más?",
    "¿Cuánto dinero gastaste en el súper?" ] },
  { chino: "那家超市离我家比较近。", correcta: 3, opciones: [
    "Esa canción es muy famosa en China.",
    "Mi hermano menor estudia en esa universidad.",
    "Hoy no tengo ganas de salir a caminar.",
    "Aquel supermercado queda bastante cerca de mi casa." ] },
  { chino: "最近我的工作比较顺利。", correcta: 0, opciones: [
    "Últimamente mi trabajo va bastante bien.",
    "Mañana tengo que presentar un examen difícil.",
    "Ayer olvidé traer mi cuaderno a clase.",
    "Este fin de semana va a llover mucho." ] },
  { chino: "他说话比较快，我听不懂。", correcta: 1, opciones: [
    "Él escribe caracteres muy bonitos.",
    "Él habla bastante rápido, no entiendo.",
    "Él vive muy lejos del centro de la ciudad.",
    "Él siempre pide lo mismo en el restaurante." ] },
      { chino: "这件衬衫太贵了。", correcta: 0, opciones: [
    "Esta camisa es demasiado cara.",
    "Esta canción suena muy bien.",
    "Este café está un poco frío.",
    "Esta tienda cierra muy temprano." ] },
  { chino: "这家超市的东西很贵。", correcta: 1, opciones: [
    "El metro de esta ciudad es muy rápido.",
    "Las cosas de este supermercado son muy caras.",
    "La comida de ese restaurante es deliciosa.",
    "El salón de clases está bastante lejos." ] },
  { chino: "请问，您贵姓？", correcta: 2, opciones: [
    "Disculpa, ¿dónde está el baño?",
    "Por favor, ¿qué hora es ahora?",
    "Disculpe, ¿cuál es su honorable apellido?",
    "Por favor, ¿cuánto cuesta este libro?" ] },
  { chino: "我觉得那杯咖啡有点贵。", correcta: 3, opciones: [
    "Creo que hoy va a hacer mucho calor.",
    "Creo que él habla chino muy bien.",
    "Creo que mañana no tenemos clases.",
    "Creo que esa taza de café está un poco cara." ] },
  { chino: "虽然很贵，但是质量很好。", correcta: 0, opciones: [
    "Aunque es muy caro, la calidad es muy buena.",
    "Aunque está lejos, podemos ir caminando.",
    "Aunque tengo sueño, voy a seguir estudiando.",
    "Aunque llueve mucho, quiero salir a correr." ] },
  { chino: "这里的房租非常贵。", correcta: 1, opciones: [
    "El clima de aquí es bastante agradable.",
    "La renta de aquí es sumamente cara.",
    "La gente de este lugar es muy amable.",
    "El transporte aquí es muy conveniente." ] },
  { chino: "手机太贵了，我不想买。", correcta: 2, opciones: [
    "La película es muy larga, no quiero verla.",
    "La sopa está muy caliente, no puedo tomarla.",
    "El celular es demasiado caro, no quiero comprarlo.",
    "La tarea es muy difícil, no sé cómo hacerla." ] },
  { chino: "这些饼干一点也不贵。", correcta: 3, opciones: [
    "Estos libros son sumamente interesantes.",
    "Estos zapatos son un poco pequeños.",
    "Estos ejercicios son bastante fáciles.",
    "Estas galletas no son nada caras." ] },
  { chino: "坐出租车去机场太贵了。", correcta: 0, opciones: [
    "Ir al aeropuerto en taxi es demasiado caro.",
    "Estudiar en la biblioteca es muy tranquilo.",
    "Desvelarse todos los días es malo para la salud.",
    "Caminar por el parque en la mañana es agradable." ] },
  { chino: "哪个更贵，这个还是那个？", correcta: 1, opciones: [
    "¿Dónde compraste eso, aquí o allá?",
    "¿Cuál es más caro, este o aquel?",
    "¿Cuándo vas a viajar, hoy o mañana?",
    "¿Qué prefieres tomar, té o café?" ] },
      { chino: "今天天气有点冷，多穿点衣服。", correcta: 1, opciones: [
    "Hoy hace mucho calor, quítate el abrigo.",
    "Hoy hace un poco de frío, ponte más ropa.",
    "Ayer llovió demasiado, no pude salir.",
    "Mañana estará muy soleado, vamos al parque." ] },
  { chino: "我今天有点累，想早点睡觉。", correcta: 0, opciones: [
    "Hoy estoy un poco cansado, quiero dormir temprano.",
    "Hoy tengo mucha hambre, voy a cocinar.",
    "Ayer estuve muy ocupado, no vi la televisión.",
    "Mañana estaré muy feliz, vendrá mi amigo." ] },
  { chino: "这件白色的衬衫有点贵。", correcta: 2, opciones: [
    "Aquellos zapatos negros son muy baratos.",
    "Esta taza de café está demasiado caliente.",
    "Esta camisa blanca es un poco cara.",
    "Ese libro de chino es bastante interesante." ] },
  { chino: "他说得太快，我有点听不懂。", correcta: 3, opciones: [
    "Ella canta muy bien, me gusta escucharla.",
    "Tú escribes muy rápido, no puedo leerlo.",
    "Ellos caminan muy lento, llegaremos tarde.",
    "Él habla demasiado rápido, me cuesta un poco entender." ] },
  { chino: "昨天晚上我有点忙，没看手机。", correcta: 1, opciones: [
    "Hoy en la mañana estuve libre y leí un libro.",
    "Anoche estuve un poco ocupado y no vi el celular.",
    "Mañana por la tarde iré al supermercado a comprar.",
    "El fin de semana pasado fui a visitar a mi tía." ] },
  { chino: "这个房间有点小，不过很干净。", correcta: 0, opciones: [
    "Esta habitación es un poco pequeña, pero muy limpia.",
    "Aquella oficina es muy grande, pero está sucia.",
    "Este hotel es demasiado caro, pero es cómodo.",
    "Esa escuela está muy lejos, pero es excelente." ] },
  { chino: "妹妹今天有点不高兴，怎么了？", correcta: 2, opciones: [
    "Mi hermano mayor está muy emocionado hoy, ¿por qué?",
    "Mi mamá está demasiado cansada hoy, ¿qué hizo?",
    "Mi hermana menor está un poco triste hoy, ¿qué pasó?",
    "Mi papá está muy ocupado hoy, ¿dónde está?" ] },
  { chino: "我觉得这杯咖啡有点苦。", correcta: 3, opciones: [
    "Pienso que este té verde está muy dulce.",
    "Creo que esta comida china está bastante picante.",
    "Siento que esta agua fría está demasiado helada.",
    "Creo que esta taza de café está un poco amarga." ] },
  { chino: "去机场的路有点远，早点走吧。", correcta: 1, opciones: [
    "El supermercado está muy cerca, caminemos despacio.",
    "El camino al aeropuerto es un poco largo, vámonos temprano.",
    "La estación de metro está enfrente, no tomes taxi.",
    "La oficina está al lado, saldremos más tarde." ] },
  { chino: "他最近工作太忙，有点瘦了。", correcta: 0, opciones: [
    "Él ha estado muy ocupado últimamente y bajó un poco de peso.",
    "Ella ha estudiado mucho últimamente y habla muy bien.",
    "Ellos han viajado demasiado y están muy cansados.",
    "Nosotros hemos trabajado duro y tenemos mucho dinero." ] },
  { chino: "周末你打算去哪喝咖啡？", correcta: 2, opciones: [
    "¿Con quién vas a tomar té mañana?",
    "¿Cuándo piensas ir a comprar comida?",
    "¿A dónde piensas ir a tomar café el fin de semana?",
    "¿Por qué quieres ir al restaurante hoy?" ] },
  { chino: "明天早上爸爸要去哪工作？", correcta: 1, opciones: [
    "¿Qué va a cocinar mamá hoy en la noche?",
    "¿A dónde va a ir papá a trabajar mañana por la mañana?",
    "¿Cuándo va a regresar mi hermano de viaje?",
    "¿Cómo va a llegar mi hermana a la escuela?" ] },
  { chino: "放假的时候你想去哪旅游？", correcta: 3, opciones: [
    "¿Qué te gusta hacer cuando estás en casa?",
    "¿Con quién prefieres estudiar durante la semana?",
    "¿Cuánto dinero necesitas para comprar el boleto?",
    "¿A dónde quieres ir de viaje en las vacaciones?" ] },
  { chino: "下班以后我们去哪吃饭？", correcta: 0, opciones: [
    "¿A dónde vamos a comer después de salir del trabajo?",
    "¿Qué vamos a beber antes de entrar a clase?",
    "¿Cuándo vamos a visitar a nuestros amigos?",
    "¿Dónde compraste esas frutas tan frescas?" ] },
  { chino: "你昨天去哪买的水果？", correcta: 2, opciones: [
    "¿Cuándo fuiste al mercado a comprar verduras?",
    "¿Con quién fuiste ayer a ver una película?",
    "¿A dónde fuiste ayer a comprar la fruta?",
    "¿Cuánto pagaste por esa ropa nueva?" ] },
  { chino: "现在太晚了，你还想去哪？", correcta: 1, opciones: [
    "Ya es muy temprano, ¿por qué te levantas?",
    "Ya es demasiado tarde, ¿a dónde quieres ir todavía?",
    "Hace mucho frío afuera, ¿qué vas a ponerte?",
    "Está lloviendo fuerte, ¿cómo vas a regresar?" ] },
  { chino: "哥哥说他想去哪学习中文？", correcta: 3, opciones: [
    "¿Cuándo dijo tu hermana que empezaría a trabajar?",
    "¿Qué dijo tu amigo sobre el examen de ayer?",
    "¿Por qué dijo tu maestro que llegaras temprano?",
    "¿A dónde dijo tu hermano mayor que quiere ir a estudiar chino?" ] },
  { chino: "这个星期天阿姨要去哪？", correcta: 0, opciones: [
    "¿A dónde va a ir la tía este domingo?",
    "¿Qué va a comprar el tío este sábado?",
    "¿Cuándo va a venir la abuela a visitarnos?",
    "¿Dónde trabaja tu primo actualmente?" ] },
  { chino: "找不到地铁站，我们该去哪？", correcta: 2, opciones: [
    "Perdimos las llaves, ¿cómo entramos a la casa?",
    "No tenemos tiempo, ¿qué podemos comer rápido?",
    "No encontramos la estación de metro, ¿a dónde debemos ir?",
    "Se acabó el café, ¿quién va a ir a comprar más?" ] },
  { chino: "你朋友明天要去哪看比赛？", correcta: 1, opciones: [
    "¿Con quién va a jugar tu hermano mañana?",
    "¿A dónde va a ir tu amigo mañana a ver el partido?",
    "¿A qué hora empieza la clase de mañana?",
    "¿Dónde guardaste los boletos del tren?" ] },
  { chino: "妹妹昨天在书店买了几本书。", correcta: 3, opciones: [
    "Mi hermano mayor compró mucha ropa ayer en la tienda.",
    "Mi mamá compró varias verduras hoy en el mercado.",
    "Mi amigo leyó un periódico esta mañana en el café.",
    "Mi hermana menor compró unos cuantos libros ayer en la librería." ] },
  { chino: "桌子上放着几本中文书。", correcta: 0, opciones: [
    "Sobre la mesa hay puestos unos cuantos libros de chino.",
    "Debajo de la silla hay un par de zapatos negros.",
    "Dentro de la mochila hay varias botellas de agua.",
    "Al lado de la cama hay una computadora portátil." ] },
  { chino: "你想借几本关于历史的书？", correcta: 2, opciones: [
    "¿Cuántas tazas de café quieres pedir ahora?",
    "¿Cuántos días vas a quedarte en esa ciudad?",
    "¿Cuántos libros sobre historia quieres pedir prestados?",
    "¿Cuántas camisas nuevas necesitas comprar hoy?" ] },
  { chino: "老师给了我几本练习本。", correcta: 1, opciones: [
    "El doctor me dio unas medicinas para el dolor.",
    "El maestro me dio unos cuantos cuadernos de ejercicios.",
    "Mi papá me dio algo de dinero para el almuerzo.",
    "Mi amiga me prestó una película muy divertida." ] },
  { chino: "我包里只有几本杂志。", correcta: 3, opciones: [
    "En mi cuarto solo hay una mesa y dos sillas.",
    "En mi refrigerador solo queda un poco de leche.",
    "En mi cartera solo traigo unas monedas sueltas.",
    "En mi bolso solo tengo unas cuantas revistas." ] },
  { chino: "他每个月都会看几本好书。", correcta: 0, opciones: [
    "Él lee unos cuantos buenos libros cada mes.",
    "Ella compra mucha ropa nueva cada semana.",
    "Ellos viajan a diferentes países cada año.",
    "Nosotros cocinamos comida saludable cada día." ] },
  { chino: "这几本书都很便宜，买吧。", correcta: 2, opciones: [
    "Estas manzanas están muy frescas, cómelas.",
    "Aquellos hoteles son demasiado caros, no vayas.",
    "Estos cuantos libros son muy baratos, cómpralos.",
    "Esas camisas son bastante grandes, pruébatelas." ] },
  { chino: "图书馆里有很多书，我拿了几本。", correcta: 1, opciones: [
    "En el supermercado hay mucha fruta, compré un kilo.",
    "En la biblioteca hay muchos libros, tomé unos cuantos.",
    "En la oficina hay mucho trabajo, terminé una parte.",
    "En la fiesta hay mucha gente, saludé a varios." ] },
  { chino: "你已经读完几本中文小说了？", correcta: 3, opciones: [
    "¿Cuántas canciones en chino ya te aprendiste?",
    "¿Cuántos caracteres chinos ya sabes escribir?",
    "¿Cuántas películas chinas ya has visto este año?",
    "¿Cuántas novelas en chino ya terminaste de leer?" ] },
  { chino: "哥哥送了我几本非常有趣的书。", correcta: 0, opciones: [
    "Mi hermano mayor me regaló unos cuantos libros muy interesantes.",
    "Mi hermana menor me compró unos boletos para el cine.",
    "Mi tío me trajo unas galletas deliciosas de su viaje.",
    "Mi amigo me recomendó un restaurante muy bueno." ] },
  { chino: "老师说必须按时报名。", correcta: 2, opciones: [
    "El jefe dice que debemos trabajar más rápido.",
    "El médico dice que tienes que descansar mucho.",
    "El maestro dice que es obligatorio inscribirse a tiempo.",
    "Mi mamá dice que tenemos que llegar temprano a casa." ] },
  { chino: "你想参加这个比赛吗？快报名吧。", correcta: 1, opciones: [
    "¿Quieres ir al concierto mañana? Compra el boleto ya.",
    "¿Quieres participar en esta competencia? Inscríbete pronto.",
    "¿Quieres aprender a cocinar? Empieza a practicar hoy.",
    "¿Quieres viajar este verano? Reserva el hotel ahora." ] },
  { chino: "明天的中文课还可以报名吗？", correcta: 3, opciones: [
    "¿Todavía se puede comprar comida en la cafetería?",
    "¿Todavía hay tiempo para tomar el último tren?",
    "¿Todavía está abierta la tienda de ropa hoy?",
    "¿Todavía es posible inscribirse para la clase de chino de mañana?" ] },
  { chino: "昨天我已经去学校报名了。", correcta: 0, opciones: [
    "Ayer ya fui a la escuela a inscribirme.",
    "Hoy en la mañana fui al banco a sacar dinero.",
    "El lunes pasado fui al hospital a ver al doctor.",
    "El fin de semana fui al parque a hacer ejercicio." ] },
  { chino: "这次考试报名的人非常多。", correcta: 2, opciones: [
    "Hay muy poca gente comprando en esta tienda.",
    "Los estudiantes de esta clase son muy inteligentes.",
    "Hay muchísima gente inscrita para este examen.",
    "Los trabajadores de esa oficina están muy ocupados." ] },
  { chino: "报名的时候需要带护照吗？", correcta: 1, opciones: [
    "¿Se necesita pagar en efectivo al entrar al museo?",
    "¿Se necesita llevar el pasaporte al momento de inscribirse?",
    "¿Hay que reservar mesa antes de ir al restaurante?",
    "¿Debemos llevar paraguas si salimos por la tarde?" ] },
    { chino: "我今天下午要去机场。", correcta: 2, opciones: [
    "Hoy por la mañana voy a la escuela.",
    "Mi hermano está trabajando en el hospital.",
    "Hoy por la tarde tengo que ir al aeropuerto.",
    "Mañana voy a comprar un teléfono nuevo." ] },

{ chino: "从这里到机场要多长时间？", correcta: 0, opciones: [
    "¿Cuánto tiempo se tarda de aquí al aeropuerto?",
    "¿Cuánto cuesta un boleto de avión?",
    "¿A qué hora empieza la clase de mañana?",
    "¿A qué distancia está tu escuela de tu casa?" ] },

{ chino: "我朋友在机场等我。", correcta: 3, opciones: [
    "Mi amigo está durmiendo en casa.",
    "Mi amigo quiere viajar conmigo.",
    "Mi amigo trabaja cerca de mi escuela.",
    "Mi amigo me está esperando en el aeropuerto." ] },

{ chino: "我们明天早上六点到机场。", correcta: 1, opciones: [
    "Llegamos a casa a las seis de la tarde.",
    "Mañana llegaremos al aeropuerto a las seis de la mañana.",
    "Mañana tenemos una clase a las seis.",
    "Ayer salimos del aeropuerto a las siete." ] },

{ chino: "你知道怎么去机场吗？", correcta: 2, opciones: [
    "¿Sabes cuándo empieza el examen?",
    "¿Sabes cuánto cuesta este teléfono?",
    "¿Sabes cómo llegar al aeropuerto?",
    "¿Sabes dónde vive mi hermano?" ] },

{ chino: "机场离我家很远。", correcta: 0, opciones: [
    "El aeropuerto está muy lejos de mi casa.",
    "La escuela está muy cerca de mi casa.",
    "El aeropuerto está al lado del hospital.",
    "Mi casa es más grande que la tuya." ] },

{ chino: "他已经在机场了。", correcta: 3, opciones: [
    "Él todavía no ha llegado a casa.",
    "Él quiere ir al aeropuerto mañana.",
    "Él está esperando el autobús.",
    "Él ya está en el aeropuerto." ] },

{ chino: "请问，去机场的车在哪里？", correcta: 1, opciones: [
    "Disculpe, ¿dónde está la entrada de la escuela?",
    "Disculpe, ¿dónde está el transporte que va al aeropuerto?",
    "Disculpe, ¿cuánto cuesta este boleto?",
    "Disculpe, ¿a qué hora abre el restaurante?" ] },

{ chino: "我昨天在机场买了一本书。", correcta: 2, opciones: [
    "Ayer compré una camisa en el centro.",
    "Hoy compré un libro en la escuela.",
    "Ayer compré un libro en el aeropuerto.",
    "Mañana voy a comprar un libro para mi amigo." ] },

{ chino: "如果你明天有时间，就来机场接我吧。", correcta: 0, opciones: [
    "Si mañana tienes tiempo, ven a recogerme al aeropuerto.",
    "Si tienes hambre, podemos comer en mi casa.",
    "Si mañana llueve, no vamos a salir.",
    "Si llegas temprano, espérame en la escuela." ] },

{ chino: "你想参加这个比赛吗？", correcta: 1, opciones: [
    "¿Quieres comprar un boleto para este viaje?",
    "¿Quieres participar en esta competencia?",
    "¿Quieres ver esta película conmigo?",
    "¿Quieres aprender a cantar esta canción?" ] },

{ chino: "我明天要参加一个会议。", correcta: 3, opciones: [
    "Mañana voy a visitar a un amigo.",
    "Ayer participé en una clase de chino.",
    "Hoy tengo que terminar este trabajo.",
    "Mañana tengo que asistir a una reunión." ] },

{ chino: "昨天有很多人参加了比赛。", correcta: 0, opciones: [
    "Ayer muchas personas participaron en la competencia.",
    "Ayer muchas personas fueron al hospital.",
    "Hoy pocos estudiantes llegaron a clase.",
    "Mañana muchas personas van a viajar." ] },

{ chino: "她没有参加昨天的聚会。", correcta: 2, opciones: [
    "Ella no compró nada ayer.",
    "Ella no conoce a las personas de la fiesta.",
    "Ella no asistió a la reunión de ayer.",
    "Ella no quiere salir de casa mañana." ] },

{ chino: "你参加过这样的活动吗？", correcta: 1, opciones: [
    "¿Has visto antes una película como esta?",
    "¿Has participado alguna vez en una actividad como esta?",
    "¿Has comprado antes algo parecido?",
    "¿Has visitado alguna vez esta ciudad?" ] },

{ chino: "我和姐姐一起参加了这个活动。", correcta: 3, opciones: [
    "Mi hermana y yo fuimos juntas a comprar comida.",
    "Mi hermana me ayudó a terminar el trabajo.",
    "Mi hermana quiere participar el próximo año.",
    "Mi hermana y yo participamos juntos en esta actividad." ] },

{ chino: "参加这个比赛需要多少钱？", correcta: 0, opciones: [
    "¿Cuánto cuesta participar en esta competencia?",
    "¿Cuánto tiempo dura esta clase?",
    "¿Cuántas personas trabajan aquí?",
    "¿A qué hora empieza la reunión?" ] },

{ chino: "他想参加学校的篮球比赛。", correcta: 2, opciones: [
    "Él quiere comprar una pelota de baloncesto.",
    "Él quiere enseñar en esta escuela.",
    "Él quiere participar en la competencia de baloncesto de la escuela.",
    "Él quiere ver un partido de fútbol." ] },

{ chino: "如果你有时间，也可以参加。", correcta: 1, opciones: [
    "Si tienes tiempo, también puedes descansar.",
    "Si tienes tiempo, también puedes participar.",
    "Si tienes hambre, también puedes comer.",
    "Si tienes dinero, también puedes comprarlo." ] },

{ chino: "我还没决定要不要参加这次考试。", correcta: 3, opciones: [
    "Todavía no sé cuándo será el próximo examen.",
    "Ya decidí estudiar más para el examen.",
    "Todavía no he terminado este examen.",
    "Todavía no he decidido si voy a presentar este examen." ] },

{ chino: "冰箱里有很多水果。", correcta: 2, opciones: [
    "Hay mucha comida en la mesa.",
    "Hay muchas verduras en el mercado.",
    "Hay mucha fruta en el refrigerador.",
    "Hay mucha agua en la botella." ] },

{ chino: "请把牛奶放进冰箱里。", correcta: 0, opciones: [
    "Por favor, mete la leche en el refrigerador.",
    "Por favor, pon el agua sobre la mesa.",
    "Por favor, compra leche en la tienda.",
    "Por favor, saca la comida del horno." ] },

{ chino: "我们家的冰箱坏了。", correcta: 3, opciones: [
    "Nuestro televisor es muy viejo.",
    "Nuestro refrigerador es muy grande.",
    "Nuestro coche está sucio.",
    "Nuestro refrigerador se descompuso." ] },

{ chino: "冰箱里的鸡蛋不多了。", correcta: 1, opciones: [
    "Hay demasiados huevos en el refrigerador.",
    "Ya no quedan muchos huevos en el refrigerador.",
    "Los huevos están encima del refrigerador.",
    "No hay leche en el refrigerador." ] },

{ chino: "你能帮我打开冰箱吗？", correcta: 2, opciones: [
    "¿Puedes ayudarme a cerrar la puerta?",
    "¿Puedes ayudarme a limpiar la cocina?",
    "¿Puedes ayudarme a abrir el refrigerador?",
    "¿Puedes ayudarme a comprar un refrigerador?" ] },

{ chino: "我把昨天买的水果放在冰箱里了。", correcta: 0, opciones: [
    "Puse en el refrigerador la fruta que compré ayer.",
    "Comí toda la fruta que compré ayer.",
    "Ayer compré un refrigerador para guardar fruta.",
    "Dejé la fruta que compré hoy en la mesa." ] },

{ chino: "这个冰箱太大了，放不进厨房。", correcta: 3, opciones: [
    "Este refrigerador es demasiado pequeño para la cocina.",
    "Este refrigerador es muy caro para nosotros.",
    "Este refrigerador está demasiado lejos de la cocina.",
    "Este refrigerador es demasiado grande y no cabe en la cocina." ] },

{ chino: "冰箱里的水是给你的。", correcta: 1, opciones: [
    "El agua de la mesa es para tu hermano.",
    "El agua que está en el refrigerador es para ti.",
    "El agua del hospital no se puede beber.",
    "El agua de la botella está muy fría." ] },

{ chino: "我想买一个新的冰箱。", correcta: 2, opciones: [
    "Quiero comprar una mesa nueva.",
    "Quiero vender mi refrigerador viejo.",
    "Quiero comprar un refrigerador nuevo.",
    "Quiero comprar comida para mañana." ] },

{ chino: "妈妈正在清理冰箱。", correcta: 0, opciones: [
    "Mamá está limpiando el refrigerador.",
    "Mamá está preparando la cena.",
    "Mamá está comprando verduras.",
    "Mamá está cerrando la ventana." ] },

{ chino: "这个多少钱？", correcta: 1, opciones: [
    "¿Dónde está esto?",
    "¿Cuánto cuesta esto?",
    "¿Qué es esto?",
    "¿De quién es esto?" ] },

{ chino: "你买的手机多少钱？", correcta: 3, opciones: [
    "¿Cuándo compraste tu teléfono?",
    "¿Dónde compraste tu teléfono?",
    "¿De qué color es el teléfono que compraste?",
    "¿Cuánto cuesta el teléfono que compraste?" ] },

{ chino: "这件衣服多少钱？", correcta: 0, opciones: [
    "¿Cuánto cuesta esta prenda de ropa?",
    "¿De qué color es esta prenda?",
    "¿Dónde compraste esta ropa?",
    "¿Te gusta esta prenda de ropa?" ] },

{ chino: "从这里到机场要多少钱？", correcta: 2, opciones: [
    "¿Cuánto tiempo se tarda de aquí al aeropuerto?",
    "¿A qué hora sale el autobús al aeropuerto?",
    "¿Cuánto cuesta ir de aquí al aeropuerto?",
    "¿Cuántas personas van al aeropuerto?" ] },

{ chino: "这本书多少钱一本？", correcta: 1, opciones: [
    "¿Cuántos libros tienes?",
    "¿Cuánto cuesta cada ejemplar de este libro?",
    "¿Cuántas páginas tiene este libro?",
    "¿Dónde puedo comprar este libro?" ] },

{ chino: "你每天买咖啡要花多少钱？", correcta: 3, opciones: [
    "¿A qué hora compras café todos los días?",
    "¿Cuánto café tomas todos los días?",
    "¿Dónde compras café todos los días?",
    "¿Cuánto dinero gastas en café cada día?" ] },

{ chino: "这个冰箱要多少钱？", correcta: 0, opciones: [
    "¿Cuánto cuesta este refrigerador?",
    "¿Cuánto mide este refrigerador?",
    "¿Cuándo llega este refrigerador?",
    "¿De qué color es este refrigerador?" ] },

{ chino: "参加这个活动要多少钱？", correcta: 2, opciones: [
    "¿Cuántas personas participan en esta actividad?",
    "¿Cuánto dura esta actividad?",
    "¿Cuánto cuesta participar en esta actividad?",
    "¿Dónde se realiza esta actividad?" ] },

{ chino: "你昨天买水果花了多少钱？", correcta: 1, opciones: [
    "¿Cuánta fruta compraste ayer?",
    "¿Cuánto dinero gastaste ayer en fruta?",
    "¿Dónde compraste la fruta ayer?",
    "¿Qué fruta compraste ayer?" ] },

{ chino: "两张去机场的车票多少钱？", correcta: 3, opciones: [
    "¿A qué hora salen los dos autobuses al aeropuerto?",
    "¿Cuánto tiempo tardan en llegar al aeropuerto?",
    "¿Dónde puedo comprar un boleto al aeropuerto?",
    "¿Cuánto cuestan dos boletos de transporte al aeropuerto?" ] },
{ chino: "请问，机场在哪里？", correcta: 2, opciones: [
    "Disculpe, ¿a qué hora sale el avión?",
    "Disculpe, ¿cuánto cuesta el boleto?",
    "Disculpe, ¿dónde está el aeropuerto?",
    "Disculpe, ¿dónde está la escuela?" ] },

{ chino: "请问，你叫什么名字？", correcta: 0, opciones: [
    "Disculpa, ¿cómo te llamas?",
    "Disculpa, ¿cuántos años tienes?",
    "Disculpa, ¿dónde vives?",
    "Disculpa, ¿qué estás做iendo?" ] },

{ chino: "请问，现在几点了？", correcta: 3, opciones: [
    "Disculpe, ¿qué día es hoy?",
    "Disculpe, ¿cuánto cuesta?",
    "Disculpe, ¿a qué hora empieza la clase?",
    "Disculpe, ¿qué hora es?" ] },

{ chino: "请问，这个多少钱？", correcta: 1, opciones: [
    "Disculpe, ¿qué es esto?",
    "Disculpe, ¿cuánto cuesta esto?",
    "Disculpe, ¿de quién es esto?",
    "Disculpe, ¿dónde compró esto?" ] },

{ chino: "请问，你知道怎么去学校吗？", correcta: 2, opciones: [
    "Disculpa, ¿sabes cuándo empieza la clase?",
    "Disculpa, ¿你今天去学校吗？",
    "Disculpa, ¿sabes cómo llegar a la escuela?",
    "Disculpa, ¿sabes quién está en la escuela?" ] },

{ chino: "请问，洗手间在哪里？", correcta: 0, opciones: [
    "Disculpe, ¿dónde está el baño?",
    "Disculpe, ¿dónde está el restaurante?",
    "Disculpe, ¿dónde está la salida?",
    "Disculpe, ¿dónde está mi habitación?" ] },

{ chino: "请问，今天可以报名吗？", correcta: 3, opciones: [
    "Disculpe, ¿puedo entrar mañana?",
    "Disculpe, ¿puedo pagar hoy?",
    "Disculpe, ¿puedo comprarlo hoy?",
    "Disculpe, ¿todavía puedo inscribirme hoy?" ] },

{ chino: "请问，你们几点关门？", correcta: 1, opciones: [
    "Disculpe, ¿a qué hora abren?",
    "Disculpe, ¿a qué hora cierran?",
    "Disculpe, ¿a qué hora llegan?",
    "Disculpe, ¿a qué hora comen?" ] },

{ chino: "请问，这个房间有人吗？", correcta: 2, opciones: [
    "Disculpe, ¿esta habitación es suya?",
    "Disculpe, ¿cuánto cuesta esta habitación?",
    "Disculpe, ¿hay alguien en esta habitación?",
    "Disculpe, ¿dónde está esta habitación?" ] },

{ chino: "请问，从这里到机场要多久？", correcta: 0, opciones: [
    "Disculpe, ¿cuánto se tarda de aquí al aeropuerto?",
    "Disculpe, ¿cuánto cuesta ir de aquí al aeropuerto?",
    "Disculpe, ¿a qué hora sale el avión?",
    "Disculpe, ¿cuántas personas van al aeropuerto?" ] },

{ chino: "明天有一场比赛。", correcta: 1, opciones: [
    "Mañana hay una reunión.",
    "Mañana hay una competencia.",
    "Ayer hubo una fiesta.",
    "Mañana hay una clase." ] },

{ chino: "你想参加比赛吗？", correcta: 3, opciones: [
    "¿Quieres ver una película?",
    "¿Quieres aprender chino?",
    "¿Quieres ir al aeropuerto?",
    "¿Quieres participar en la competencia?" ] },

{ chino: "我们赢了这场比赛。", correcta: 0, opciones: [
    "Ganamos esta competencia.",
    "Perdimos esta competencia.",
    "Participamos en la competencia de ayer.",
    "Todavía no empieza la competencia." ] },

{ chino: "这场比赛什么时候开始？", correcta: 2, opciones: [
    "¿Dónde se realiza esta competencia?",
    "¿Quién ganó esta competencia?",
    "¿Cuándo empieza esta competencia?",
    "¿Cuánto cuesta participar en esta competencia?" ] },

{ chino: "昨天的比赛非常精彩。", correcta: 1, opciones: [
    "La competencia de mañana será muy difícil.",
    "La competencia de ayer estuvo muy emocionante.",
    "La competencia de ayer fue muy corta.",
    "Hoy no hubo ninguna competencia." ] },

{ chino: "他没有参加今天的比赛。", correcta: 3, opciones: [
    "Él ganó la competencia de hoy.",
    "Él llegó tarde a la competencia.",
    "Él quiere participar mañana.",
    "Él no participó en la competencia de hoy." ] },

{ chino: "我们学校每年都有比赛。", correcta: 0, opciones: [
    "En nuestra escuela hay competencias todos los años.",
    "En nuestra escuela hay reuniones todos los meses.",
    "Nuestra escuela participó ayer en una competencia.",
    "Nuestra escuela no tiene clases este año." ] },

{ chino: "你觉得这场比赛怎么样？", correcta: 2, opciones: [
    "¿Cuánto duró esta competencia?",
    "¿Cuándo empieza esta competencia?",
    "¿Qué te pareció esta competencia?",
    "¿Dónde viste esta competencia?" ] },

{ chino: "比赛结束以后，我们一起吃饭吧。", correcta: 1, opciones: [
    "Antes de la competencia, comamos juntos.",
    "Después de la competencia, comamos juntos.",
    "Después de la clase, vayamos a casa.",
    "Cuando termine la reunión, llámame." ] },

{ chino: "这次比赛有很多人参加。", correcta: 3, opciones: [
    "Esta vez muy pocas personas participaron.",
    "Muchas personas están viendo la televisión.",
    "Esta competencia es muy difícil.",
    "Muchas personas participan en esta competencia." ] },

{ chino: "我傍晚回家。", correcta: 2, opciones: [
    "Regreso a casa por la mañana.",
    "Regreso a casa al mediodía.",
    "Regreso a casa al atardecer.",
    "Regreso a casa a medianoche." ] },

{ chino: "我们傍晚一起去吃饭吧。", correcta: 0, opciones: [
    "Vamos a comer juntos al atardecer.",
    "Vamos a desayunar juntos mañana.",
    "Vamos a estudiar juntos por la noche.",
    "Vamos a comprar comida al mediodía." ] },

{ chino: "今天傍晚下雨了。", correcta: 3, opciones: [
    "Ayer por la mañana llovió.",
    "Hoy por la tarde hizo mucho calor.",
    "Mañana por la noche lloverá.",
    "Hoy al atardecer llovió." ] },

{ chino: "他每天傍晚都去公园。", correcta: 1, opciones: [
    "Él va al parque todas las mañanas.",
    "Él va al parque todos los atardeceres.",
    "Él va a la escuela todas las tardes.",
    "Él va al parque todos los fines de semana." ] },

{ chino: "傍晚的天气很舒服。", correcta: 2, opciones: [
    "El clima de la mañana es muy frío.",
    "El clima de hoy es muy malo.",
    "El clima al atardecer es muy agradable.",
    "El clima de mañana será muy caluroso." ] },

{ chino: "你今天傍晚有时间吗？", correcta: 0, opciones: [
    "¿Tienes tiempo hoy al atardecer?",
    "¿Tienes tiempo mañana por la mañana?",
    "¿Tienes tiempo esta noche?",
    "¿Tienes tiempo el próximo fin de semana?" ] },

{ chino: "我喜欢傍晚的时候散步。", correcta: 3, opciones: [
    "Me gusta correr por las mañanas.",
    "Me gusta dormir por las tardes.",
    "Me gusta caminar por la noche.",
    "Me gusta pasear al atardecer." ] },

{ chino: "我们昨天傍晚到了机场。", correcta: 1, opciones: [
    "Ayer por la mañana llegamos al aeropuerto.",
    "Ayer al atardecer llegamos al aeropuerto.",
    "Mañana al atardecer llegaremos al aeropuerto.",
    "Ayer al mediodía llegamos a casa." ] },

{ chino: "傍晚的时候，街上的人很多。", correcta: 2, opciones: [
    "Por la mañana hay poca gente en la calle.",
    "Por la noche hay muchos coches en la calle.",
    "Al atardecer hay mucha gente en la calle.",
    "Al mediodía las tiendas están cerradas." ] },

{ chino: "我明天傍晚来接你。", correcta: 0, opciones: [
    "Mañana al atardecer vendré a recogerte.",
    "Mañana por la mañana vendré a verte.",
    "Hoy por la noche te llamaré.",
    "Ayer al atardecer fui a buscarte." ] },

{ chino: "这件衣服很好看，不过太贵了。", correcta: 1, opciones: [
    "Esta ropa es muy barata, pero no es bonita.",
    "Esta prenda es muy bonita, pero es demasiado cara.",
    "Esta prenda es bonita y muy barata.",
    "Esta prenda es demasiado grande para mí." ] },

{ chino: "我想去，不过今天没时间。", correcta: 3, opciones: [
    "No quiero ir porque hoy no tengo tiempo.",
    "Quiero ir y hoy tengo tiempo.",
    "No pude ir ayer porque estaba ocupado.",
    "Quiero ir, pero hoy no tengo tiempo." ] },

{ chino: "他很忙，不过他会来。", correcta: 0, opciones: [
    "Él está muy ocupado, pero vendrá.",
    "Él está muy ocupado y no vendrá.",
    "Él no está ocupado, pero no quiere venir.",
    "Él vino porque no estaba ocupado." ] },

{ chino: "这个房间不大，不过很干净。", correcta: 2, opciones: [
    "Esta habitación es grande, pero está sucia.",
    "Esta habitación es pequeña y está sucia.",
    "Esta habitación no es grande, pero está muy limpia.",
    "Esta habitación es grande y está muy limpia." ] },

{ chino: "我喜欢喝咖啡，不过晚上不喝。", correcta: 1, opciones: [
    "Me gusta el café, pero no lo tomo por la mañana.",
    "Me gusta tomar café, pero no lo tomo por la noche.",
    "No me gusta el café, pero lo tomo por la noche.",
    "Me gusta tomar café todas las noches." ] },

{ chino: "他会说中文，不过说得不太好。", correcta: 3, opciones: [
    "Él no sabe hablar chino.",
    "Él habla chino muy bien.",
    "Él quiere aprender a hablar chino.",
    "Él sabe hablar chino, pero no lo habla muy bien." ] },

{ chino: "今天有点冷，不过没有昨天冷。", correcta: 0, opciones: [
    "Hoy hace un poco de frío, pero no tanto como ayer.",
    "Hoy hace más frío que ayer.",
    "Ayer hacía un poco de frío, pero hoy hace calor.",
    "Hoy y ayer hizo mucho calor." ] },

{ chino: "我买了一个冰箱，不过还没送到。", correcta: 2, opciones: [
    "Quiero comprar un refrigerador, pero no tengo dinero.",
    "Compré un refrigerador y ya llegó.",
    "Compré un refrigerador, pero todavía no lo han entregado.",
    "No compré el refrigerador porque era caro." ] },

{ chino: "比赛很难，不过我想参加。", correcta: 1, opciones: [
    "La competencia es fácil, pero no quiero participar.",
    "La competencia es difícil, pero quiero participar.",
    "La competencia es difícil y no puedo participar.",
    "Quiero ver la competencia porque es fácil." ] },

{ chino: "他昨天来了，不过没说什么。", correcta: 3, opciones: [
    "Él no vino ayer porque estaba enfermo.",
    "Él vino ayer y habló mucho.",
    "Él dijo que vendría mañana.",
    "Él vino ayer, pero no dijo nada." ] },

{ chino: "我经常去这家商店。", correcta: 2, opciones: [
    "Nunca voy a esta tienda.",
    "Ayer fui a esta tienda.",
    "Voy a esta tienda con frecuencia.",
    "Mañana voy a abrir esta tienda." ] },

{ chino: "你经常喝咖啡吗？", correcta: 0, opciones: [
    "¿Tomas café con frecuencia?",
    "¿Cuánto café tomas al día?",
    "¿Dónde compras el café?",
    "¿Te gusta el café frío?" ] },

{ chino: "他经常参加学校的比赛。", correcta: 3, opciones: [
    "Él nunca participa en las competencias de la escuela.",
    "Él ganó la competencia de la escuela.",
    "Él quiere organizar una competencia.",
    "Él participa con frecuencia en las competencias de la escuela." ] },

{ chino: "我妈妈经常在家做饭。", correcta: 1, opciones: [
    "Mi mamá está cocinando ahora.",
    "Mi mamá cocina en casa con frecuencia.",
    "Mi mamá nunca cocina en casa.",
    "Mi mamá trabaja en un restaurante." ] },

{ chino: "你为什么经常迟到？", correcta: 2, opciones: [
    "¿Por qué llegaste tarde ayer?",
    "¿A qué hora llegas a casa?",
    "¿Por qué llegas tarde con frecuencia?",
    "¿Por qué saliste temprano hoy?" ] },

{ chino: "我们经常一起学习中文。", correcta: 0, opciones: [
    "Estudiamos chino juntos con frecuencia.",
    "Ayer estudiamos chino juntos.",
    "Queremos empezar a estudiar chino.",
    "Estudiamos inglés todos los días." ] },

{ chino: "这家商店经常在傍晚关门。", correcta: 3, opciones: [
    "Esta tienda siempre abre por la mañana.",
    "Esta tienda cerró ayer al mediodía.",
    "Esta tienda nunca cierra por la noche.",
    "Esta tienda suele cerrar al atardecer." ] },

{ chino: "我经常忘记带手机。", correcta: 1, opciones: [
    "Ayer perdí mi teléfono.",
    "Con frecuencia olvido llevar mi teléfono.",
    "Siempre llevo dos teléfonos.",
    "Quiero comprar un teléfono nuevo." ] },

{ chino: "你经常去机场接朋友吗？", correcta: 2, opciones: [
    "¿Fuiste ayer al aeropuerto con tu amigo?",
    "¿Cuándo vas a recoger a tu amigo?",
    "¿Vas con frecuencia al aeropuerto a recoger amigos?",
    "¿Tu amigo trabaja en el aeropuerto?" ] },

{ chino: "他经常把水果放在冰箱里。", correcta: 0, opciones: [
    "Él pone la fruta en el refrigerador con frecuencia.",
    "Él nunca pone fruta en el refrigerador.",
    "Él compró fruta para el refrigerador.",
    "Él está limpiando el refrigerador." ] },

{ chino: "我的房间很大。", correcta: 1, opciones: [
    "Mi habitación es muy pequeña.",
    "Mi habitación es muy grande.",
    "Mi casa es muy vieja.",
    "Mi habitación está muy lejos." ] },

{ chino: "你的房间在哪里？", correcta: 3, opciones: [
    "¿De qué color es tu habitación?",
    "¿Cuánto cuesta tu habitación?",
    "¿Quién está en tu habitación?",
    "¿Dónde está tu habitación?" ] },

{ chino: "请把书放在我的房间里。", correcta: 0, opciones: [
    "Por favor, pon el libro en mi habitación.",
    "Por favor, saca el libro de mi habitación.",
    "Por favor, pon el libro en la cocina.",
    "Por favor, limpia mi habitación." ] },

{ chino: "这个房间有两张床。", correcta: 2, opciones: [
    "Esta habitación tiene dos ventanas.",
    "Esta habitación tiene una cama.",
    "Esta habitación tiene dos camas.",
    "Esta habitación tiene dos puertas." ] },

{ chino: "我姐姐正在房间里睡觉。", correcta: 1, opciones: [
    "Mi hermana está estudiando en su habitación.",
    "Mi hermana está durmiendo en la habitación.",
    "Mi hermana está limpiando su habitación.",
    "Mi hermana acaba de salir de la habitación." ] },

{ chino: "这个房间太小了。", correcta: 3, opciones: [
    "Esta habitación es demasiado grande.",
    "Esta habitación está demasiado sucia.",
    "Esta habitación es demasiado cara.",
    "Esta habitación es demasiado pequeña." ] },

{ chino: "你能帮我打扫房间吗？", correcta: 0, opciones: [
    "¿Puedes ayudarme a limpiar la habitación?",
    "¿Puedes ayudarme a encontrar mi habitación?",
    "¿Puedes ayudarme a reservar una habitación?",
    "¿Puedes ayudarme a comprar una cama?" ] },

{ chino: "房间里的灯还开着。", correcta: 2, opciones: [
    "La ventana de la habitación está abierta.",
    "La luz de la habitación está apagada.",
    "La luz de la habitación sigue encendida.",
    "La puerta de la habitación está cerrada." ] },

{ chino: "我们需要一个安静的房间。", correcta: 1, opciones: [
    "Necesitamos una habitación grande.",
    "Necesitamos una habitación tranquila.",
    "Necesitamos una habitación más barata.",
    "Necesitamos una habitación con dos camas." ] },

{ chino: "我昨天在房间里找到了我的手机。", correcta: 3, opciones: [
    "Ayer perdí mi teléfono en la habitación.",
    "Hoy compré un teléfono para mi habitación.",
    "Ayer dejé mi teléfono en la escuela.",
    "Ayer encontré mi teléfono en la habitación." ] },

{ chino: "我们中午一起吃饭吧。", correcta: 2, opciones: [
    "Vamos a desayunar juntos mañana.",
    "Vamos a cenar juntos esta noche.",
    "Vamos a comer juntos al mediodía.",
    "Vamos a tomar café juntos por la tarde." ] },
{ chino: "你中午几点下班？", correcta: 0, opciones: [
    "¿A qué hora sales del trabajo al mediodía?",
    "¿A qué hora empiezas a trabajar por la mañana?",
    "¿A qué hora llegas a casa por la noche?",
    "¿A qué hora termina la clase de chino?" ] },
{ chino: "我中午不回家吃饭。", correcta: 3, opciones: [
    "Por la noche no quiero salir de casa.",
    "Por la mañana no desayuno en casa.",
    "Hoy no voy a trabajar por la tarde.",
    "Al mediodía no regreso a casa para comer." ] },
{ chino: "中午的天气非常热。", correcta: 1, opciones: [
    "Por la noche hace mucho frío.",
    "Al mediodía hace muchísimo calor.",
    "Por la mañana está lloviendo mucho.",
    "Esta semana el clima está muy agradable." ] },
{ chino: "他每天中午都睡觉。", correcta: 2, opciones: [
    "Él trabaja todos los días por la noche.",
    "Él estudia chino todas las mañanas.",
    "Él duerme todos los días al mediodía.",
    "Él sale a caminar todas las tardes." ] },
{ chino: "我们中午十二点见面。", correcta: 0, opciones: [
    "Nos vemos a las doce del mediodía.",
    "Nos vemos a las seis de la mañana.",
    "Nos vemos a las ocho de la noche.",
    "Nos vemos mañana por la tarde." ] },
{ chino: "中午的时候，学校食堂有很多人。", correcta: 3, opciones: [
    "Por la noche hay pocos estudiantes en la escuela.",
    "Por la mañana la cafetería está cerrada.",
    "Los profesores comen juntos en un restaurante.",
    "Al mediodía hay mucha gente en la cafetería de la escuela." ] },
{ chino: "今天中午你想吃什么？", correcta: 1, opciones: [
    "¿Qué quieres comprar esta tarde?",
    "¿Qué quieres comer hoy al mediodía?",
    "¿Qué quieres estudiar mañana por la mañana?",
    "¿Dónde quieres cenar esta noche?" ] },
{ chino: "我中午要去银行办事。", correcta: 2, opciones: [
    "Por la noche tengo que ir al hospital.",
    "Mañana por la mañana voy a la escuela.",
    "Al mediodía tengo que ir al banco a hacer unos trámites.",
    "Esta tarde voy a comprar ropa." ] },
{ chino: "如果中午下雨，我们就在家吃饭。", correcta: 0, opciones: [
    "Si llueve al mediodía, comeremos en casa.",
    "Si hace frío por la noche, iremos al cine.",
    "Si mañana hace sol, iremos a la escuela.",
    "Si esta tarde tengo tiempo, visitaré a mi amigo." ] },

{ chino: "星期天我不去上班。", correcta: 2, opciones: [
    "El lunes no voy a la escuela.",
    "El sábado no quiero salir.",
    "El domingo no voy a trabajar.",
    "El viernes tengo que estudiar." ] },
{ chino: "你星期天有时间吗？", correcta: 1, opciones: [
    "¿Tienes trabajo mañana por la mañana?",
    "¿Tienes tiempo el domingo?",
    "¿Quieres ir al cine esta noche?",
    "¿Vas a viajar el próximo mes?" ] },
{ chino: "星期天我们去公园吧。", correcta: 3, opciones: [
    "El sábado vamos a la escuela.",
    "El lunes vamos a trabajar juntos.",
    "Mañana iremos al supermercado.",
    "Vamos al parque el domingo." ] },
{ chino: "我星期天通常在家休息。", correcta: 0, opciones: [
    "Normalmente descanso en casa los domingos.",
    "Normalmente estudio en la biblioteca los sábados.",
    "Todos los días trabajo en una oficina.",
    "Los viernes siempre voy al gimnasio." ] },
{ chino: "这个星期天你想做什么？", correcta: 2, opciones: [
    "¿Qué hiciste el domingo pasado?",
    "¿A qué hora empieza la clase el lunes?",
    "¿Qué quieres hacer este domingo?",
    "¿Dónde vas a trabajar mañana?" ] },
{ chino: "星期天商店开门吗？", correcta: 1, opciones: [
    "¿La escuela cierra los viernes?",
    "¿Las tiendas abren los domingos?",
    "¿El banco abre mañana por la mañana?",
    "¿El restaurante está cerrado esta noche?" ] },
{ chino: "星期天早上我想去跑步。", correcta: 3, opciones: [
    "El sábado por la tarde quiero ir de compras.",
    "El lunes por la mañana tengo que trabajar.",
    "El domingo por la noche quiero ver una película.",
    "El domingo por la mañana quiero salir a correr." ] },
{ chino: "我爸爸星期天要来看我们。", correcta: 0, opciones: [
    "Mi papá va a venir a visitarnos el domingo.",
    "Mi hermano viene a visitarnos el lunes.",
    "Mi mamá quiere llamarnos esta noche.",
    "Mi amigo va a trabajar con nosotros mañana." ] },
{ chino: "如果星期天下雨，我们就不出去了。", correcta: 2, opciones: [
    "Si mañana hace calor, iremos a la playa.",
    "Si el sábado tengo tiempo, visitaré a mi familia.",
    "Si llueve el domingo, no saldremos.",
    "Si hoy hace frío, nos quedaremos en la escuela." ] },
{ chino: "星期天晚上我们一起看电影怎么样？", correcta: 1, opciones: [
    "¿Qué tal si estudiamos chino el lunes por la mañana?",
    "¿Qué tal si vemos una película juntos el domingo por la noche?",
    "¿Quieres ir al restaurante el sábado al mediodía?",
    "¿Por qué no vamos al parque mañana por la tarde?" ] },

{ chino: "从这里怎么走到学校？", correcta: 3, opciones: [
    "¿Cuánto tiempo se tarda en llegar a la escuela?",
    "¿Dónde está la entrada de la escuela?",
    "¿Qué autobús va al hospital?",
    "¿Cómo se llega desde aquí hasta la escuela?" ] },
{ chino: "请问，去机场怎么走？", correcta: 0, opciones: [
    "Disculpe, ¿cómo se llega al aeropuerto?",
    "Disculpe, ¿cuánto cuesta un boleto de avión?",
    "Disculpe, ¿a qué hora sale el avión?",
    "Disculpe, ¿dónde puedo comprar una maleta?" ] },
{ chino: "你知道去银行怎么走吗？", correcta: 2, opciones: [
    "¿Sabes dónde está el hospital?",
    "¿Sabes cuándo cierra el banco?",
    "¿Sabes cómo llegar al banco?",
    "¿Sabes cuánto dinero necesito?" ] },
{ chino: "一直往前走，然后向左拐。", correcta: 1, opciones: [
    "Camina hacia atrás y después gira a la derecha.",
    "Sigue todo derecho y después gira a la izquierda.",
    "Cruza la calle y entra en la tienda.",
    "Gira a la derecha y después regresa a casa." ] },
{ chino: "去地铁站怎么走？", correcta: 3, opciones: [
    "¿Dónde puedo comprar un boleto de autobús?",
    "¿Cuándo llega el próximo tren?",
    "¿Cuánto cuesta ir en taxi?",
    "¿Cómo se llega a la estación de metro?" ] },
{ chino: "从学校到医院怎么走？", correcta: 0, opciones: [
    "¿Cómo se llega desde la escuela hasta el hospital?",
    "¿Cuánto cuesta estudiar en esa escuela?",
    "¿A qué hora abre el hospital?",
    "¿Qué tan lejos está tu casa de la escuela?" ] },
{ chino: "你先过马路，再往右走。", correcta: 2, opciones: [
    "Primero entra en la tienda y después sal por la izquierda.",
    "Primero gira a la izquierda y después cruza el puente.",
    "Primero cruza la calle y después sigue hacia la derecha.",
    "Primero camina hacia atrás y después gira a la izquierda." ] },
{ chino: "请问，去火车站应该怎么走？", correcta: 1, opciones: [
    "Disculpe, ¿a qué hora sale el tren?",
    "Disculpe, ¿cómo debo llegar a la estación de tren?",
    "Disculpe, ¿dónde está la parada de autobús?",
    "Disculpe, ¿cuánto cuesta este boleto?" ] },
{ chino: "如果你不知道怎么走，可以问路。", correcta: 3, opciones: [
    "Si no tienes dinero, puedes tomar un taxi.",
    "Si llegas tarde, puedes esperar aquí.",
    "Si estás cansado, puedes descansar un poco.",
    "Si no sabes cómo llegar, puedes preguntar por el camino." ] },
{ chino: "从这家饭店到火车站怎么走，走路要多久？", correcta: 0, opciones: [
    "¿Cómo se llega desde este restaurante hasta la estación de tren y cuánto se tarda caminando?",
    "¿Cuánto cuesta comer en este restaurante y a qué hora cierra?",
    "¿Cómo se llega desde la estación de tren hasta el aeropuerto en autobús?",
    "¿Dónde está este restaurante y qué comida venden?" ] },
{ chino: "你今天怎么样？", correcta: 2, opciones: [
    "¿A dónde vas hoy?",
    "¿Qué quieres comprar hoy?",
    "¿Cómo estás hoy?",
    "¿Qué hiciste ayer?" ] },
{ chino: "这个饭店怎么样？", correcta: 0, opciones: [
    "¿Qué tal está este restaurante?",
    "¿Dónde está este restaurante?",
    "¿Cuánto cuesta este restaurante?",
    "¿A qué hora abre este restaurante?" ] },
{ chino: "你的中文学得怎么样？", correcta: 3, opciones: [
    "¿Cuándo empezaste a estudiar chino?",
    "¿Por qué quieres aprender chino?",
    "¿Dónde estudias chino?",
    "¿Qué tal va tu aprendizaje del chino?" ] },
{ chino: "今天天气怎么样？", correcta: 1, opciones: [
    "¿A qué hora empieza el día?",
    "¿Qué tal está el clima hoy?",
    "¿Qué tiempo hizo ayer?",
    "¿Cuándo va a llover?" ] },
{ chino: "你觉得这件衣服怎么样？", correcta: 2, opciones: [
    "¿Cuánto cuesta esta ropa?",
    "¿Dónde compraste esta ropa?",
    "¿Qué te parece esta prenda de ropa?",
    "¿De qué color quieres esta ropa?" ] },
{ chino: "这家宾馆怎么样？很安静，也比较便宜。", correcta: 0, opciones: [
    "¿Qué tal está este hotel? Es muy tranquilo y también bastante barato.",
    "¿Dónde está este hotel? Está cerca de la escuela.",
    "¿Cuánto cuesta este hotel? Es muy caro.",
    "¿Quién trabaja en este hotel? Es muy amable." ] },
{ chino: "你爸爸的身体怎么样？", correcta: 3, opciones: [
    "¿Dónde trabaja tu papá?",
    "¿Qué edad tiene tu papá?",
    "¿Qué le gusta comer a tu papá?",
    "¿Cómo está la salud de tu papá?" ] },
{ chino: "如果明天天气好，我们去公园，怎么样？", correcta: 1, opciones: [
    "Si mañana hace frío, nos quedaremos en casa.",
    "Si mañana hace buen tiempo, vamos al parque, ¿qué te parece?",
    "¿A qué hora vamos mañana al supermercado?",
    "¿Por qué no fuimos ayer al parque?" ] },
{ chino: "你觉得这个办法怎么样？", correcta: 2, opciones: [
    "¿Quién te enseñó este método?",
    "¿Cuándo podemos usar este método?",
    "¿Qué te parece esta solución?",
    "¿Dónde encontraste esta solución?" ] },
{ chino: "这本书怎么样？我觉得很有意思，而且不太难。", correcta: 0, opciones: [
    "¿Qué tal está este libro? Me parece muy interesante y además no es demasiado difícil.",
    "¿Cuánto cuesta este libro? Es interesante, pero muy difícil.",
    "¿Dónde compraste este libro? No tiene muchas páginas.",
    "¿Quién escribió este libro? No me parece interesante." ] },
{ chino: "你今天怎么样？", correcta: 2, opciones: [
    "¿A dónde vas hoy?",
    "¿Qué quieres comprar hoy?",
    "¿Cómo estás hoy?",
    "¿Qué hiciste ayer?" ] },
{ chino: "这个饭店怎么样？", correcta: 0, opciones: [
    "¿Qué tal está este restaurante?",
    "¿Dónde está este restaurante?",
    "¿Cuánto cuesta este restaurante?",
    "¿A qué hora abre este restaurante?" ] },
{ chino: "你的中文学得怎么样？", correcta: 3, opciones: [
    "¿Cuándo empezaste a estudiar chino?",
    "¿Por qué quieres aprender chino?",
    "¿Dónde estudias chino?",
    "¿Qué tal va tu aprendizaje del chino?" ] },
{ chino: "今天天气怎么样？", correcta: 1, opciones: [
    "¿A qué hora empieza el día?",
    "¿Qué tal está el clima hoy?",
    "¿Qué tiempo hizo ayer?",
    "¿Cuándo va a llover?" ] },
{ chino: "你觉得这件衣服怎么样？", correcta: 2, opciones: [
    "¿Cuánto cuesta esta ropa?",
    "¿Dónde compraste esta ropa?",
    "¿Qué te parece esta prenda de ropa?",
    "¿De qué color quieres esta ropa?" ] },
{ chino: "这家宾馆怎么样？很安静，也比较便宜。", correcta: 0, opciones: [
    "¿Qué tal está este hotel? Es muy tranquilo y también bastante barato.",
    "¿Dónde está este hotel? Está cerca de la escuela.",
    "¿Cuánto cuesta este hotel? Es muy caro.",
    "¿Quién trabaja en este hotel? Es muy amable." ] },
{ chino: "你爸爸的身体怎么样？", correcta: 3, opciones: [
    "¿Dónde trabaja tu papá?",
    "¿Qué edad tiene tu papá?",
    "¿Qué le gusta comer a tu papá?",
    "¿Cómo está la salud de tu papá?" ] },
{ chino: "如果明天天气好，我们去公园，怎么样？", correcta: 1, opciones: [
    "Si mañana hace frío, nos quedaremos en casa.",
    "Si mañana hace buen tiempo, vamos al parque, ¿qué te parece?",
    "¿A qué hora vamos mañana al supermercado?",
    "¿Por qué no fuimos ayer al parque?" ] },
{ chino: "你觉得这个办法怎么样？", correcta: 2, opciones: [
    "¿Quién te enseñó este método?",
    "¿Cuándo podemos usar este método?",
    "¿Qué te parece esta solución?",
    "¿Dónde encontraste esta solución?" ] },
{ chino: "这本书怎么样？我觉得很有意思，而且不太难。", correcta: 0, opciones: [
    "¿Qué tal está este libro? Me parece muy interesante y además no es demasiado difícil.",
    "¿Cuánto cuesta este libro? Es interesante, pero muy difícil.",
    "¿Dónde compraste este libro? No tiene muchas páginas.",
    "¿Quién escribió este libro? No me parece interesante." ] },   
{ chino: "今天的天气很热。", correcta: 1, opciones: [
    "Hoy hace mucho frío.",
    "Hoy hace mucho calor.",
    "Hoy está lloviendo mucho.",
    "Hoy hace buen tiempo." ] },
{ chino: "你觉得热吗？", correcta: 3, opciones: [
    "¿Tienes frío?",
    "¿Tienes hambre?",
    "¿Estás cansado?",
    "¿Tienes calor?" ] },
{ chino: "夏天这里非常热。", correcta: 0, opciones: [
    "En verano hace muchísimo calor aquí.",
    "En invierno hace mucho frío aquí.",
    "En verano llueve mucho aquí.",
    "En primavera hace mucho viento aquí." ] },
{ chino: "今天太热了，我不想出去。", correcta: 2, opciones: [
    "Hoy hace demasiado frío y no quiero salir.",
    "Hoy está lloviendo mucho y no quiero salir.",
    "Hoy hace demasiado calor y no quiero salir.",
    "Hoy hace buen tiempo y quiero salir." ] },
{ chino: "你要喝热水还是冷水？", correcta: 1, opciones: [
    "¿Quieres tomar café o té?",
    "¿Quieres tomar agua caliente o fría?",
    "¿Quieres tomar leche caliente o fría?",
    "¿Quieres tomar agua o café?" ] },
{ chino: "这杯咖啡太热了。", correcta: 3, opciones: [
    "Esta taza de café está demasiado fría.",
    "Esta taza de café es demasiado grande.",
    "Esta taza de café es demasiado cara.",
    "Esta taza de café está demasiado caliente." ] },
{ chino: "房间里很热，开一下窗户吧。", correcta: 0, opciones: [
    "Hace mucho calor en la habitación, abre la ventana.",
    "Hace mucho frío en la habitación, cierra la ventana.",
    "La habitación está muy oscura, enciende la luz.",
    "La habitación está muy sucia, límpiala." ] },
{ chino: "昨天比今天热。", correcta: 2, opciones: [
    "Hoy hace más calor que ayer.",
    "Ayer hizo más frío que hoy.",
    "Ayer hizo más calor que hoy.",
    "Hoy hace tanto calor como ayer." ] },
{ chino: "虽然很热，但是我们还是去跑步了。", correcta: 1, opciones: [
    "Aunque hacía frío, salimos a correr.",
    "Aunque hacía mucho calor, de todos modos salimos a correr.",
    "Como hacía mucho calor, no salimos a correr.",
    "Aunque hacía calor, nos quedamos en casa." ] },
{ chino: "等天气不那么热了，我们再出去玩吧。", correcta: 3, opciones: [
    "Salgamos a jugar antes de que haga calor.",
    "Salgamos a jugar aunque haga mucho calor.",
    "Esperemos a que deje de llover para salir a jugar.",
    "Esperemos a que no haga tanto calor para salir a divertirnos." ] },       





];