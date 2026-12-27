// Azar de Argeconomics: probabilidades y desenlaces de cada decisión, en todos los niveles.
// PARA CALIBRAR: cambiá el número de cada renglón. Es la chance (en %) de que salga bien si venís parejo.
// Formato: [chance, qué pasa si sale bien, qué pasa si sale mal]
const AZAR={
1890:[
 [ // 1. No hay oro para pagarle a Londres
  [55,"Londres acepta esperar. Ganaste unos meses.","Pagaste con el último oro y te dieron apenas unas semanas."], // Pagar y pedir una prórroga
  [40,"El oro queda en casa y la bronca de afuera dura menos de lo temido.","Los diarios de Londres te llaman estafador y el comercio se frena."], // Dejar de pagar ya
  [45,"Aparecen varios compradores y suben la oferta.","Hay un solo comprador, y sabe que estás apurado."], // Vender tierras y ferrocarriles
 ],
 [ // 2. Billetes sin respaldo
  [60,"El nuevo organismo pone orden y los billetes se reciben con menos dudas.","Se crea, pero nadie cree que vaya a decir que no."], // Crear la Caja de Conversión
  [30,"Los bancos reabren y la gente deja de hacer cola.","Los billetes nuevos van derecho a comprar oro."], // Emitir para salvar a los bancos
  [35,"El humo convence: el oro afloja esa misma tarde.","Se quema plata y se quema el crédito. Los comercios no tienen con qué pagar."], // Quemar billetes en público
 ],
 [ // 3. Se cae Baring, tu banquero
  [55,"Tu enviado cae bien y las puertas siguen abiertas.","Lo hacen esperar semanas en la antesala."], // Mandar un negociador a Londres
  [35,"París se anima y manda una parte.","En París y Berlín ya leyeron las noticias de Londres."], // Buscar plata en París y Berlín
  [35,"Con Baring en el piso, nadie tiene fuerza para reclamarte.","Los demás acreedores se juntan y te cierran todas las puertas juntos."], // Cortar todos los pagos
 ],
 [ // 4. Te ofrecen 15 millones de libras
  [60,"Entra la plata y los bancos respiran.","La mitad se va en pagar lo que ya debías."], // Firmar
  [30,"Aceptan perder algo antes que perder todo.","Se levantan de la mesa y lo cuentan en toda Europa."], // Pedir una quita
  [50,"Alcanza para lo urgente sin hipotecar lo demás.","Es muy poco para calmar a alguien."], // Aceptar una parte
 ],
 [ // 5. La recaudación se derrumba
  [60,"La gente protesta, pero paga.","Aparece el contrabando de tabaco y se junta la mitad."], // Impuestos al alcohol, al tabaco y a los fósforos
  [50,"Los precios de afuera acompañan y el campo lo absorbe.","Los barcos esperan y el campo guarda la lana."], // Cobrarles a los que exportan
  [50,"Recortás oficinas que nadie extraña.","Los despedidos llenan la plaza frente a tu ventana."], // Achicar el Estado
 ],
 [ // 6. Corrida contra los bancos oficiales
  [40,"El susto pasa y los bancos llegan enteros al lunes.","La gente que no cobra se junta en la puerta y no se va."], // Suspender los retiros
  [35,"Al ver que pagan, muchos dejan la plata adentro.","Cobran en papel y corren a cambiarlo por oro."], // Pagar con billetes nuevos
  [40,"Ver el oro sobre el mostrador calma a la fila.","La fila crece: todos quieren llegar antes de que se acabe."], // Pagar con oro
 ],
 [ // 7. Dos gigantes quebrados
  [55,"La liquidación es ordenada y otros bancos toman clientes.","Caen también comercios que no tenían nada que ver."], // Liquidarlos
  [20,"Esta vez la plata alcanza y abren de nuevo.","Es el mismo agujero, ahora más grande."], // Rescatarlos otra vez
  [35,"El banco nuevo abre con menos sucursales y menos dudas.","Dos quebrados juntos suman un quebrado enorme."], // Fusionarlos
 ],
 [ // 8. El oro, más caro que nunca
  [50,"Nadie emite, y el oro empieza a bajar solo.","Faltan billetes hasta para pagar jornales."], // Aguantar sin emitir
  [40,"La venta sorprende a los que apostaban en contra.","Compran todo lo que ofrecés y piden más."], // Vender oro
  [25,"Algunos se asustan y venden.","El mercado se muda a la otra cuadra y sube el precio."], // Perseguir a los especuladores
 ],
 [ // 9. ¿Quién va a prestar ahora?
  [50,"El banco abre y el interior vuelve a tener crédito.","Nadie compra acciones y al Estado le cuesta más de lo pensado."], // Banco de la Nación con acciones al público
  [50,"Traen oro y prestan desde el primer día.","Prestan a los amigos de siempre y cobran caro."], // Banco con capital inglés
  [45,"Los bancos que quedan en pie son los más sanos.","En el interior no queda ni uno donde pedir."], // Que se arreglen los privados
 ],
 [ // 10. Vuelve la buena cosecha
  [70,"Las bodegas se llenan y el oro queda en la caja.","Llueve en plena cosecha y queda menos para guardar."], // Guardarlo
  [60,"Los comercios lo notan enseguida y venden más.","Nadie baja un precio y vos recaudás menos."], // Bajar los impuestos nuevos
  [65,"Londres toma nota: con este país se puede hablar.","Agradecen el gesto y no ofrecen nada a cambio."], // Adelantar pagos en Londres
 ],
],
1952:[
 [ // 1. Salarios: ¿la última suba en dos años?
  [60,"Los gremios aceptan esperar y los precios aflojan.","Los comercios remarcan antes de que empiece a regir."], // Subir ahora y congelar dos años
  [45,"Las negociaciones salen rápido y sin paros.","Cada acuerdo empuja al siguiente, y los precios corren adelante."], // Negociar todos los años
  [35,"Los precios se frenan tan rápido que el sueldo aguanta.","Las fábricas venden menos y la bronca crece."], // Congelar sin subir
 ],
 [ // 2. No alcanza el trigo
  [60,"La gente lo toma como un esfuerzo compartido.","El pan negro se vuelve el chiste de todos, y el reproche."], // Mezclar la harina
  [55,"El trigo llega a tiempo y a buen precio.","Pagás caro: afuera saben que lo necesitás."], // Importar trigo
  [50,"Los cupos se cumplen y nadie se queda sin pan.","Hay reventa de cupones y colas desde la madrugada."], // Racionar
 ],
 [ // 3. El campo no quiere sembrar
  [60,"El productor te cree y siembra más.","El productor escucha otra promesa y siembra lo mismo."], // Prometer un precio mejor
  [50,"Los tractores llegan justo para la siembra.","Los créditos salen tarde y los tractores también."], // Crédito barato para tractores
  [45,"El campo responde y vuelve a haber grano.","El precio sube enseguida y el grano, no."], // Dejar que venda por su cuenta
 ],
 [ // 4. No hay dólares para todo
  [55,"Los talleres se arreglan con lo que hay.","Faltan repuestos y paran fábricas que andaban bien."], // Solo combustible y remedios
  [35,"Exportar vuelve a convenir y entran divisas.","Los precios suben a la par y la ventaja se evapora."], // Devaluar
  [50,"El crédito sale y nadie hace mucho ruido.","Los diarios lo cuentan como una rendición."], // Pedir un préstamo en Estados Unidos
 ],
 [ // 5. La carne: ¿se come o se exporta?
  [60,"Las familias cumplen y salen más barcos.","Los viernes no hay carne en el plato, pero tampoco en el puerto."], // Un día sin carne por semana
  [45,"El precio sube menos de lo temido y aparecen más vacas.","El mostrador se dispara en una semana."], // Precio libre
  [45,"El asado barato cae bien y la cuenta es manejable.","Se vende tanta que no queda para exportar."], // Subsidiarla
 ],
 [ // 6. Las fábricas frenan
  [55,"La inflación baja y pocos talleres cierran.","Los que quiebran son los chicos, y eran muchos."], // Mantener corto el crédito
  [40,"Las fábricas producen más y los precios casi no se mueven.","La plata va a precios y a compras afuera."], // Soltar crédito
  [50,"Las obras arrancan rápido y dan trabajo en los barrios.","Las obras se demoran y los billetes ya están en la calle."], // Obra pública
 ],
 [ // 7. Comercios que remarcan
  [40,"Los precios se calman y la mercadería sigue ahí.","La mercadería pasa del estante a la trastienda."], // Reforzar los controles
  [55,"Los ajustes son chicos y todos saben a qué atenerse.","Cada revisión es una excusa para subir un poco más."], // Revisar los precios cada mes
  [40,"Vuelve la mercadería y la competencia frena los precios.","Vuelve la mercadería con precios que nadie esperaba."], // Levantar los controles
 ],
 [ // 8. Falta carne en las ciudades
  [60,"Llegan más reses y el aumento se nota poco.","El intermediario se queda con la diferencia."], // Liberar la venta mayorista
  [35,"Los carniceros cumplen y hay para todos.","El cartel dice un precio. La carnicería está vacía."], // Dejar el precio máximo
  [45,"El Estado compra bien y abastece las ciudades.","Comprás caro, y una parte se echa a perder."], // Que la compre el Estado
 ],
 [ // 9. Viene una buena cosecha
  [60,"La cosecha es grande y se vende en el mejor momento.","El precio de afuera baja justo cuando salís a vender."], // Que la compre toda el IAPI
  [55,"Los productores venden rápido y entran las divisas.","Se vende todo afuera y el pan sube."], // Que la venda el productor
  [60,"Los silos quedan llenos para un año difícil.","Guardás justo cuando afuera pagaban mejor."], // Guardar una reserva de trigo
 ],
 [ // 10. El plan que viene
  [60,"Aparecen inversiones y el campo se anima.","Los frutos tardan y la gente se cansa de esperar."], // Campo y petróleo primero
  [35,"El consumo vuelve con fuerza y los precios esperan.","En dos meses estás donde empezaste, con menos divisas."], // Volver a expandir
  [45,"Llegan las primeras máquinas y se nota.","El debate es feroz y los inversores miran desde lejos."], // Traer capital extranjero
 ],
],
1959:[
 [ // 1. Asumís con los precios disparados
  [50,"El discurso prende y te dan tiempo.","El discurso se recuerda, pero para mal."], // Pedir paciencia y seguir
  [35,"El alivio se nota y los precios tardan en reaccionar.","Los que te prestan frenan el giro siguiente."], // Aflojar el plan
  [40,"Empresas y gremios cumplen el primer mes.","El primero que remarca rompe el pacto."], // Acuerdo de precios y salarios
 ],
 [ // 2. No alcanza para pagar los sueldos del Estado
  [50,"Los empleados esperan y los precios se frenan.","Hay huelga en las oficinas y no se mueve un papel."], // Atrasar pagos y no emitir
  [30,"Todos cobran y el salto de precios es menor de lo temido.","El aumento se va en una semana de almacén."], // Emitir para pagar
  [50,"Los bancos ayudan sin ahogar a la industria.","Las fábricas se quedan sin crédito y suspenden gente."], // Crédito de los bancos
 ],
 [ // 3. El dólar baja solo: ¿lo tocás?
  [55,"El mercado encuentra un precio y entran divisas.","El dólar va y viene, y nadie se anima a fijar precios."], // Dejarlo libre
  [40,"El precio fijo ordena todo y casi no gastás reservas.","Te prueban todos los días, y cada día gastás más."], // Fijarlo
  [60,"Comprás sin que el precio se mueva demasiado.","Se dan cuenta de que comprás y piden más."], // Comprar para juntar reservas
 ],
 [ // 4. Paro de los metalúrgicos
  [40,"El conflicto termina y tu regla queda en pie.","La huelga se alarga y otros gremios se suman."], // Aumento solo con más productividad
  [40,"Vuelven a trabajar y los demás esperan su turno.","Al día siguiente hay seis gremios en la puerta."], // Aumento general
  [55,"La suma alcanza para levantar el paro.","A unos les parece poco y a otros, demasiado."], // Mediar con una suma fija
 ],
 [ // 5. Llega la misión del FMI
  [60,"Cumplís y el giro entra completo.","Una meta no se cumple y el giro viene recortado."], // Cumplir las metas
  [45,"Entienden que sin aire no hay plan.","Te dicen que lo van a pensar. Lo piensan mucho."], // Pedir metas más blandas
  [30,"Aparecen otros que prestan y no pasa nada grave.","Los bancos preguntan por qué el Fondo no está."], // Arreglarte sin el Fondo
 ],
 [ // 6. Los trenes pierden una fortuna
  [50,"El sistema mejora y se empieza a notar.","Hay paro de trenes y el ahorro no aparece."], // Subir tarifas y achicar personal
  [40,"El ahorro es grande y el transporte se reacomoda.","Pueblos enteros cortan las vías."], // Cerrar ramales
  [50,"El boleto barato ayuda y el agujero crece poco.","El agujero se come lo que ahorraste en otro lado."], // Seguir subsidiando
 ],
 [ // 7. Petróleo: ¿quién lo saca?
  [60,"Los pozos rinden antes de lo previsto.","Las empresas cumplen tarde y la polémica no afloja."], // Acelerar los contratos con empresas extranjeras
  [40,"YPF sorprende y produce más.","Faltan equipos, y se importa petróleo."], // Que lo haga solo YPF
  [35,"Mejoran las condiciones y nadie se va.","Las empresas paran las perforaciones y esperan."], // Renegociar los contratos
 ],
 [ // 8. La industria pide crédito
  [55,"Los precios aflojan y la mayoría aguanta.","Cierran fábricas que estaban por salir adelante."], // Mantener el crédito cortado
  [40,"La producción crece más que los precios.","La plata llega al dólar antes que a las máquinas."], // Abrir el crédito
  [55,"Las máquinas llegan y se ponen a producir.","Hay más papeles que máquinas."], // Solo para comprar máquinas
 ],
 [ // 9. Viene la cosecha
  [60,"El campo protesta, pero vende.","El campo guarda la cosecha y espera otro ministro."], // Mantener el impuesto
  [55,"El campo vende todo y entran las divisas.","Venden igual que siempre, y vos cobrás menos."], // Bajarlo
  [35,"La comida baja y el campo vende igual.","El productor siembra menos y lo dice en voz alta."], // Subirlo
 ],
 [ // 10. Fin de año: ¿aflojás?
  [55,"La confianza se sostiene y el año cierra ordenado.","Todos esperaban un alivio, y se nota."], // Seguir un año más
  [55,"Se festeja en las plazas y las cuentas aguantan.","El aumento llega tarde y los precios lo alcanzan."], // Aumento para jubilados
  [45,"Los empresarios invierten lo que se ahorran.","Se ahorran el impuesto y no invierten nada."], // Bajar impuestos
 ],
],
1975:[
 [ // 1. Dos años de precios pisados
  [25,"Es un mazazo, pero uno solo, y entran divisas.","El salto se contagia a todo y la calle estalla."], // Corregir todo de golpe
  [45,"El plan se entiende y los precios suben de a poco.","Todos se adelantan a la próxima suba."], // Corregir en seis meses
  [25,"Los precios siguen quietos un tiempo más.","La góndola se vacía y las divisas se esfuman."], // No tocar nada
 ],
 [ // 2. Los gremios piden mucho más
  [25,"Los gremios protestan y al final aceptan.","Las centrales obreras llenan la plaza en tu contra."], // Anular los acuerdos y dar 50%
  [35,"La calle se calma y las empresas absorben una parte.","Los precios suben la misma tarde de la firma."], // Aceptar todos los acuerdos
  [50,"El que menos gana lo siente y afloja el reclamo.","Los gremios grandes dicen que es una limosna."], // Suma fija para todos
 ],
 [ // 3. Paro general
  [45,"La calle se vacía y los precios suben menos de lo temido.","Cediste, y todos lo anotaron."], // Dar marcha atrás
  [20,"El paro se desarma y tu decreto queda en pie.","Son días sin transporte, sin fábricas y sin aliados."], // Sostener el decreto
  [50,"El bolsillo mejora y el conflicto baja.","No alcanza para levantar el paro y te falta recaudación."], // Bajar impuestos al salario
 ],
 [ // 4. Góndolas vacías
  [40,"Por unas semanas, todos cumplen.","La tregua dura lo que tarda el primer aumento."], // Pedir una tregua
  [50,"Reaparece todo, y la competencia frena los precios.","Reaparece todo, a precio de lujo."], // Liberar los precios
  [55,"Los barcos llegan rápido y se llenan los estantes.","La mercadería queda trabada en el puerto."], // Importar alimentos
 ],
 [ // 5. El dólar se atrasa otra vez
  [55,"Nadie se asusta y el campo sigue vendiendo.","Los que esperan la próxima suba no venden nada."], // Subirlo de a poco y seguido
  [35,"El salto alcanza y entran divisas.","Los precios suben detrás y hay que empezar de nuevo."], // Otra devaluación grande
  [25,"El dólar quieto ordena los precios.","Los que saben compran barato y se llevan tus reservas."], // Fijarlo
 ],
 [ // 6. Todos corren detrás de todos
  [50,"La carrera sigue, pero sin sobresaltos.","El ajuste llega siempre un mes tarde."], // Ajustar todo cada pocos meses
  [40,"Los precios se frenan y todavía hay mercadería.","Cartel nuevo, estante vacío."], // Congelar noventa días
  [35,"Los precios aflojan y el malestar se contiene.","Paran las fábricas una por una, sin avisar."], // Frenar los sueldos
 ],
 [ // 7. El FMI puede compensar lo que no exportaste
  [65,"El Fondo aprueba rápido y sin vueltas.","El trámite se demora y llega menos."], // Pedirle la compensación
  [45,"Dos bancos se animan y la plata entra.","Te prestan poco, porque leen los diarios."], // Crédito de bancos privados
  [50,"Se importa menos y las fábricas se arreglan.","Falta una pieza y para toda la línea."], // Frenar importaciones
 ],
 [ // 8. El déficit se paga imprimiendo
  [40,"Se paga todo y los precios no se aceleran más.","Cada billete nuevo vale menos que el anterior."], // Seguir emitiendo
  [30,"El agujero se achica y los gremios negocian.","Paran la luz, los trenes y el teléfono."], // Recortar en las empresas públicas
  [45,"Se recauda más de lo esperado.","Los que pueden no pagan, y los que pagan se enojan."], // Impuesto de emergencia
 ],
 [ // 9. El sueldo perdió de nuevo
  [50,"Las fiestas son tranquilas.","Los precios se enteran antes que los sueldos."], // Aumento de emergencia
  [45,"La gente espera y los precios aflojan.","Es una Navidad con cacerolas y sin brindis."], // Esperar a enero
  [45,"Los productos aparecen y la gente lo agradece.","Los diez productos se agotan a las nueve de la mañana."], // Canasta con precio fijo
 ],
 [ // 10. Fin de año con la caja justa
  [50,"Los proveedores aceptan cobrar en marzo.","Los proveedores cortan las entregas."], // Patear los pagos
  [55,"Cumplir te devuelve algo de crédito.","Pagaste, nadie lo notó y la caja quedó seca."], // Pagar
  [35,"El campo vende y entran divisas.","El campo espera otra devaluación y no vende."], // Devaluar para juntar dólares
 ],
],
1985:[
 [ // 1. Los precios suben 1% por día
  [55,"Los comercios cumplen y la gente controla los precios.","Muchos remarcaron la noche anterior."], // Congelar todo y cambiar la moneda
  [35,"La baja es lenta, pero nadie se asusta.","Nadie cree en tus metas y todos remarcan antes."], // Ir bajando de a poco
  [35,"Los precios ceden antes de que ceda la paciencia.","La recesión llega rápido. La baja de precios, no."], // Ajuste fuerte sin congelar
 ],
 [ // 2. Prometiste no emitir más
  [55,"Los números cierran y te empiezan a creer.","Las obras paran y el ahorro no alcanza."], // Cumplir a rajatabla
  [35,"La excepción queda en excepción.","A la semana piden otra excepción."], // Emitir solo para sueldos
  [50,"El tope se respeta y nadie se alarma.","El tope se corre a fin de mes."], // Permitir una emisión con tope
 ],
 [ // 3. Paro general
  [50,"El paro pasa y el plan sigue entero.","El paro es enorme y otros gremios se suman."], // Sostener los sueldos congelados
  [35,"El sueldo mejora y los comercios se contienen.","Los precios se descongelan solos."], // Suba general
  [55,"El gesto alcanza y la grieta no se abre.","Los que quedaron afuera piden lo mismo."], // Suba solo para los que menos ganan
 ],
 [ // 4. El FMI y los bancos quieren un acuerdo
  [60,"El giro llega y los bancos aflojan.","El giro se demora, porque falta un papel."], // Cumplir metas y recibir giros
  [30,"Guardás los dólares y los bancos prefieren negociar.","Te cortan hasta el crédito para importar."], // Frenar los pagos
  [35,"Otros deudores te acompañan y consiguen algo.","Cada país termina arreglando por su cuenta."], // Pedir pagar menos intereses
 ],
 [ // 5. Las tarifas se atrasan
  [55,"La gente lo agradece y el déficit crece poco.","El agujero de las tarifas crece más rápido que el alivio."], // No tocarlas hasta votar
  [45,"El aumento se absorbe y las cuentas mejoran.","Todos usan tu aumento para justificar el suyo."], // Subirlas ya
  [50,"La industria lo absorbe sin remarcar.","La industria lo pasa a precios en la primera factura."], // Subirlas solo a la industria
 ],
 [ // 6. Ganaste las legislativas
  [50,"El congelamiento aguanta y nadie lo discute.","Cada semana aparece un producto que no cumple."], // Extender el congelamiento
  [45,"Los precios suben un poco y se acomodan.","Los precios salen todos juntos, como de una olla a presión."], // Salir ahora que te creen
  [45,"El déficit baja y el plan gana cuerpo.","Los tuyos te votan en contra."], // Bajar más el déficit
 ],
 [ // 7. La carne y la verdura no obedecen
  [50,"Llega la mercadería y los precios bajan.","Llega tarde y ya nadie la espera."], // Importar y negociar
  [45,"Suben unos días y después aflojan.","Suben, y arrastran a todo lo demás."], // Dejarlos libres
  [30,"Los mercados aflojan y hay verdura.","El mercado cierra un día, y al siguiente también."], // Multar a los mercados
 ],
 [ // 8. Los gremios quieren volver a negociar
  [50,"Los gremios protestan poco y los precios también.","Es poco para el gremio y mucho para el comercio."], // Aumento chico por decreto
  [35,"Los acuerdos son razonables y baja la tensión.","Un gremio saca mucho y los demás copian."], // Paritarias libres
  [35,"El plan aguanta y los gremios esperan a abril.","Los paros empiezan en febrero."], // Nada hasta abril
 ],
 [ // 9. ¿Movés el dólar?
  [45,"El número redondo todavía convence.","Los exportadores guardan y esperan que lo muevas."], // Dejarlo en 0,80
  [55,"Los movimientos son tan chicos que nadie se alarma.","Todos calculan la próxima suba y se adelantan."], // Subirlo de a poquito
  [35,"Los exportadores venden y el salto se frena ahí.","Los precios suben casi lo mismo que el dólar."], // Devaluar 20% de una
 ],
 [ // 10. El congelamiento hace agua
  [50,"Los precios suben en cuotas, como querías.","Los permisos tardan y la gente remarca igual."], // Pasar a precios administrados
  [25,"Contra todo pronóstico, vuelve a frenar los precios.","Ya se sabían el truco: remarcaron antes."], // Congelar otra vez
  [35,"Suben de golpe y después encuentran un techo.","Suben de golpe, y al otro día, otra vez."], // Soltar todo
 ],
],
1989:[
 [ // 1. El dólar se escapó
  [35,"El mercado libre calma un poco la fiebre.","El precio oficial queda ridículo en dos días."], // Liberar una parte del mercado
  [25,"Por unas semanas, la foto parece real.","Los comercios cierran antes que vender a ese precio."], // Congelar precios y dólar
  [40,"Muchos se quedan en australes y el dólar afloja.","Cobran el interés y con eso compran dólares."], // Subir más la tasa
 ],
 [ // 2. Se vota en dos semanas
  [35,"Llegás a la elección sin otro estallido.","Los precios no esperan a que se vote."], // Dejar los ajustes para después
  [35,"La gente entiende que no había otra.","La boleta llega el mismo día que la urna."], // Subir tarifas antes de votar
  [35,"La foto juntos calma los mercados.","El otro prefiere esperar a que te hundas."], // Pactar con el que gane
 ],
 [ // 3. Los precios cambian a la mañana y a la tarde
  [40,"Circulan menos billetes y los precios aflojan.","Las colas terminan en vidrieras rotas."], // Limitar los retiros de efectivo
  [25,"Los sueldos se pagan y alcanza para la semana.","El billete nuevo ya no compra lo que compraba el viejo."], // Imprimir billetes más grandes
  [50,"La comida llega a los barrios y baja la tensión.","Los camiones no alcanzan y hay saqueos."], // Canasta de emergencia
 ],
 [ // 4. Plan nuevo: ¿dónde ponés el dólar?
  [45,"El salto alcanza y nadie espera otro.","A la semana ya se habla de otro salto."], // Un salto a 650, y quieto
  [35,"El dólar encuentra un precio más rápido de lo pensado.","El dólar sube cada hora, y la leche también."], // Dejarlo libre
  [35,"Los precios frenan y las divisas se van despacio.","Todos compran lo barato, y lo barato es tu dólar."], // Dejarlo atrasado
 ],
 [ // 5. ¿Quién pone los precios?
  [45,"Las empresas cumplen y los precios se clavan.","Las empresas suben primero y firman después."], // Tarifas al cielo y acuerdo con las grandes
  [25,"Esta vez la gente lo hace cumplir.","Ya lo vieron varias veces: remarcaron el viernes."], // Congelamiento general
  [35,"Los precios llegan a un techo y empiezan a bajar.","Nadie sabe cuánto valen las cosas, y por las dudas cobran más."], // Precios libres
 ],
 [ // 6. ¿Vendés las empresas públicas?
  [55,"Hay interesados y el plan gana crédito.","Hay más abogados que compradores."], // Una ley para privatizar
  [40,"Dos empresas dejan de perder.","Pasan los meses y pierden lo mismo."], // Ordenarlas primero
  [35,"El ahorro es grande y aparece rápido.","Hay barrios enteros en la calle."], // Cerrar las que pierden
 ],
 [ // 7. Bajó la inflación: ahora, los sueldos
  [60,"Los gremios lo aceptan y nadie remarca.","A los gremios les parece poco y a los comercios, una señal."], // Un aumento moderado
  [25,"El consumo vuelve y los precios esperan.","La rueda vuelve a girar en quince días."], // Recuperar todo lo perdido
  [45,"La gente te da un mes más.","La paciencia se termina antes que el mes."], // Esperar
 ],
 [ // 8. La deuda interna crece sola
  [40,"La renovación sale completa.","Renuevan la mitad y la otra mitad va al dólar."], // Renovarla a esas tasas
  [30,"La bola desaparece y el enojo pasa.","Nadie te vuelve a prestar un austral."], // Canjearla a la fuerza
  [45,"Las cuentas mejoran y piden menos interés.","El ahorro llega tarde y los tuyos ya se fueron."], // Bajar el gasto
 ],
 [ // 9. La brecha llega a 50%
  [30,"La brecha se achica sola.","La brecha se agranda y nadie liquida un dólar."], // Aguantar el oficial
  [35,"La corrección alcanza y vuelven las ventas.","Es tan chica que todos esperan otra."], // Devaluar un poco
  [35,"El dólar sube, frena y se ordena.","El dólar sube y no encuentra techo."], // Dejarlo flotar
 ],
 [ // 10. Vuelve la híper
  [35,"Es feo y corto: los precios encuentran un límite.","Los precios corren más rápido que nunca."], // Soltar el dólar y los precios
  [20,"Funciona, contra todo pronóstico.","Los estantes se vacían en un día."], // Congelar de nuevo
  [35,"Sin australes en la calle, los precios se frenan.","Los ahorristas llenan los tribunales y las veredas."], // Cambiar plazos fijos por bonos
 ],
],
2001:[
 [ // 1. Sos el tercer ministro del mes
  [50,"La plata entra rápido y te dan tiempo.","Muchos pasan al efectivo para no pagarlo."], // Impuesto al cheque
  [35,"Los mercados festejan y la calle, por ahora, aguanta.","Las universidades se llenan y tu propio partido te suelta."], // Insistir con el recorte
  [50,"Los gobernadores firman y cumplen el primer mes.","Firman para la foto y siguen gastando."], // Pacto con las provincias
 ],
 [ // 2. ¿Tocás la regla del 1 a 1?
  [25,"Los exportadores respiran y nadie corre al banco.","Quisiste mejorar el 1 a 1 y muchos entienden que se termina."], // Sumar el euro a la regla
  [55,"La regla sigue siendo lo único que nadie discute.","Nadie duda de la regla, y nadie consigue trabajo."], // No tocar nada
  [60,"Los bancos muestran espaldas y la gente se queda.","Los bancos guardan los dólares y cortan el crédito."], // Reforzar a los bancos
 ],
 [ // 3. Vencen miles de millones y nadie renueva barato
  [45,"Compraste tiempo. Caro, pero tiempo.","Aceptan el canje a una tasa que huele a default."], // Aceptar el megacanje
  [25,"Los bonistas prefieren cobrar menos antes que nada.","Te llaman defaulteador y la gente corre al banco."], // Pedir una quita ahora
  [50,"Pagás en fecha y algunos lo valoran.","Pagás en fecha y la caja se vacía a la vista de todos."], // Pagar todo como está
 ],
 [ // 4. La industria no puede competir
  [35,"Las fábricas venden afuera y nadie habla de devaluar.","Todos leen lo mismo: el 1 a 1 tiene fecha de vencimiento."], // Dólar distinto para exportar
  [50,"Algunas empresas vuelven a tomar gente.","Las empresas se guardan la rebaja y no toman a nadie."], // Bajar impuestos al trabajo
  [55,"Los números mejoran y la recesión no se agrava.","Cierran fábricas y con ellas se va la recaudación."], // Cuidar la caja
 ],
 [ // 5. Julio: ya nadie te presta
  [40,"Duele, pero te creen.","Ajustaste, se vendió menos y hay que ajustar de nuevo."], // Ley de déficit cero
  [40,"Se junta plata sin tocar los sueldos.","Los que tenían que pagar ya sacaron la plata."], // Subir impuestos a los que más ganan
  [40,"Los comercios aceptan los papeles y se mueve el consumo.","Los comercios los toman con descuento y la gente quiere dólares."], // Pagar una parte con bonos
 ],
 [ // 6. El FMI ofrece más plata
  [60,"El giro llega y la fila del banco se achica.","El giro llega y se va por la misma puerta en semanas."], // Tomar todo y cumplir
  [35,"La garantía convence a varios bonistas.","Los bonistas miran la garantía y piden otra."], // Usarla para renegociar
  [35,"Te arreglás solo y la gente lo valora.","Sin el Fondo atrás, los que dudaban ya no dudan."], // No atarte al Fondo
 ],
 [ // 7. Las provincias se quedan sin pesos
  [50,"Los bonos circulan y los sueldos se pagan.","Cada provincia tiene su moneda y nadie quiere ninguna."], // Dejar que emitan bonos
  [50,"Las provincias pagan y afloja la tensión.","Pediste que fuera la última vez. Ya llamaron de nuevo."], // Rescatarlas con caja nacional
  [35,"Algunas se ordenan y nadie sale a la ruta.","Hay cortes de ruta en seis provincias."], // Que ajusten
 ],
 [ // 8. Perdiste las elecciones de octubre
  [45,"El mercado agradece que no haya sorpresas.","Todos esperaban un cambio, y eras vos."], // Seguir con el plan
  [45,"La oposición se sienta y calma a los bancos.","Se sacan la foto y al otro día piden tu renuncia."], // Compartir el costo con la oposición
  [50,"El ingreso llega a los barrios y se nota.","Las listas se arman tarde y llegan a pocos."], // Un plan de empleo
 ],
 [ // 9. Noviembre: la fuga se acelera
  [30,"Los bancos entran. Refunfuñan, pero entran.","Nadie cree que sea voluntario y la gente corre a la ventanilla."], // Canjear la deuda local
  [30,"El salto es ordenado y la fuga se corta.","Los que deben en dólares amanecen quebrados."], // Salir del 1 a 1 con un plan
  [35,"La tasa convence y los depósitos se quedan.","Una tasa así solo confirma que algo anda mal."], // Subir las tasas al cielo
 ],
 [ // 10. Hay cola en todos los bancos
  [20,"Frenaste la corrida. Tenés semanas, no meses.","Los ahorristas ya no están en la cola: están en la calle."], // Poner un corralito
  [15,"Ven que hay plata y la fila se deshace.","La fila da vuelta la manzana y la caja no alcanza."], // Pagarles a todos
  [30,"Los bancos abren otra vez y nadie rompe nada.","El dólar nuevo no convence y los ahorristas golpean las persianas."], // Feriado bancario y devaluar
 ],
],
2018:[
 [ // 1. La sequía se lleva la cosecha
  [45,"Llegan dólares de afuera y nadie se apura.","Los que te prestan empiezan a mirar la puerta."], // Seguir con el plan
  [50,"El mercado te da crédito por adelantarte.","Las obras paran y el mercado ni se entera."], // Frenar obras y gasto
  [55,"El dólar sube sin sustos y se importa menos.","Cada suba chica alimenta la siguiente."], // Dejar subir el dólar de a poco
 ],
 [ // 2. Corrida contra el peso
  [35,"La venta frena la corrida ese mismo día.","Compran todo lo que vendés y vuelven mañana."], // Vender reservas
  [40,"El dólar sube, se cansa y se queda.","El dólar sube y nadie sabe dónde para."], // Dejar que el dólar suba
  [50,"Muchos se quedan en pesos y la corrida afloja.","La tasa asusta más de lo que convence."], // Subir fuerte la tasa
 ],
 [ // 3. Nadie te presta: ¿llamás al FMI?
  [55,"La cifra impresiona y la corrida se frena.","La cifra impresiona. La palabra FMI, más."], // Pedir un préstamo grande
  [35,"Los dólares quedan adentro y nadie hace drama.","Aparece otro dólar en la calle, y es más caro."], // Cerrar la salida de dólares
  [30,"El ajuste convence y el crédito vuelve de a poco.","Ajustás solo, y la calle te lo hace saber."], // Ajustar sin el Fondo
 ],
 [ // 4. El dólar no se queda quieto
  [45,"La cara nueva cae bien y el dólar se queda quieto.","En la primera conferencia se contradice."], // Cambiar la conducción
  [30,"Te creen y casi no tenés que vender.","Cada banco del mundo prueba tu precio."], // Fijar un precio y defenderlo
  [45,"El dólar se mueve mucho, pero solo unos días.","El miedo pone el precio, y es alto."], // Flotar sin intervenir
 ],
 [ // 5. ¿Cómo desarmás las Lebac?
  [55,"Los pesos se van a otros bonos y el dólar ni se mueve.","Lo que cancelás va directo al dólar."], // Cancelarlas de a poco
  [35,"Los bancos aceptan y se termina el problema.","Los ahorristas lo leen como un manotazo."], // Canjearlas por bonos largos
  [50,"Renuevan casi todo.","Renuevan, pero cada vez por menos días."], // Renovarlas con más tasa
 ],
 [ // 6. El dólar salta a casi $40
  [45,"El dólar baja y los pesos vuelven.","Las empresas se quedan sin crédito y el dólar afloja apenas."], // Tasa al 60%
  [30,"La sorpresa funciona y el dólar retrocede.","Vendés mucho y el dólar te pasa por arriba."], // Vender reservas en bloque
  [35,"La corrida se corta y el resto sigue andando.","Vuelve la brecha, y con ella los que viven de la brecha."], // Volver a los controles
 ],
 [ // 7. Hay que cerrar las cuentas
  [55,"Los exportadores pagan y el mercado respira.","El campo vende menos y se guarda la cosecha."], // Impuesto a las exportaciones
  [45,"Las cuentas cierran y el riesgo país baja.","Los gobernadores te cortan las leyes."], // Recortar solo gasto
  [45,"Se junta más de lo previsto.","La plata que querías cobrar ya está afuera."], // Más impuestos a los que más tienen
 ],
 [ // 8. El FMI ofrece más, con otra regla
  [60,"El dólar se queda quieto por primera vez en meses.","El dólar se calma porque no se vende nada."], // Aceptar la emisión cero
  [30,"El Fondo acepta y te queda margen.","Te lo dan de mala gana y el mercado lo nota."], // Pedir la plata sin esa regla
  [30,"Te arreglás con lo que hay y la gente lo valora.","El mercado hace la cuenta y le falta plata."], // No ampliar el acuerdo
 ],
 [ // 9. La recesión pega en la calle
  [60,"Las empresas pagan y las fiestas pasan tranquilas.","Las empresas chicas avisan que no pueden."], // Bono de fin de año
  [35,"Vuelve algo de crédito y el dólar no reacciona.","El dólar reacciona antes que el crédito."], // Bajar la tasa antes de tiempo
  [50,"El programa se cumple y el riesgo afloja.","El programa se cumple y la heladera, vacía."], // No mover nada
 ],
 [ // 10. Llega el giro grande
  [70,"El récord de reservas tranquiliza a todos.","Son reservas prestadas y el mercado lo sabe."], // Guardarlos para pagar deuda
  [40,"El dólar baja y los precios acompañan.","Los que esperaban para irse te compran barato."], // Usarlos para bajar el dólar
  [55,"Pagar antes sorprende bien.","Pagaste antes y ahora preguntan con qué vas a pagar después."], // Adelantar pagos
 ],
],
2023:[
 [ // 1. La peor sequía en décadas
  [45,"Las fábricas tiran con el stock que tenían.","Los permisos se traban y paran líneas enteras."], // Racionar importaciones
  [35,"El salto alcanza y el campo sale a vender.","Los precios suben en días y la ventaja se pierde."], // Devaluar ahora
  [60,"El Fondo entiende y afloja las metas.","El Fondo entiende, pero manda otra lista de pedidos."], // Pedirle aire al FMI
 ],
 [ // 2. Vence la deuda en pesos
  [55,"Casi todos aceptan esperar.","Entran los bancos públicos y pocos más."], // Canjearla para el año próximo
  [25,"Se paga todo y los pesos se quedan quietos.","Los pesos cobrados van derecho al dólar."], // Pagarla emitiendo
  [40,"El recorte se nota en las cuentas y poco en la calle.","Los tuyos te preguntan de qué lado estás."], // Achicar el gasto
 ],
 [ // 3. El campo no vende
  [60,"El campo vende rápido y se llenan los silos del puerto.","Venden lo justo y esperan otro dólar especial."], // Dólar especial para la soja
  [45,"El productor vende lo que guardaba.","El productor agradece y sigue esperando."], // Bajar las retenciones
  [30,"El precio de afuera sube y algo venden.","No venden nada y el rumor de devaluación crece."], // Esperar
 ],
 [ // 4. Los precios suben 8% por mes
  [40,"El plazo fijo vuelve a tentar.","El que gana con la tasa se pasa al dólar."], // Subir la tasa a 97%
  [35,"Las góndolas aguantan y la gente respira.","Falta lo congelado y sube lo demás."], // Congelar precios
  [40,"Todos cumplen los primeros meses.","El primero que se corre arrastra al resto."], // Acuerdo con empresas y gremios
 ],
 [ // 5. Le toca cobrar al FMI y no hay dólares
  [60,"China acepta y el vencimiento pasa sin ruido.","China acepta por menos y te hace esperar."], // Pagar con yuanes
  [25,"El Fondo prefiere sentarse a negociar.","El mundo se entera antes de que lo expliques."], // No pagar y seguir negociando
  [40,"Pagar te da aire para negociar mejor.","Pagaste y ahora todos miran la caja vacía."], // Pagar con reservas
 ],
 [ // 6. Faltan días para las primarias
  [50,"Entra recaudación y los precios se mueven poco.","Los importadores lo pasan a precios esa semana."], // Impuesto a las importaciones
  [40,"El cartel llega quieto al domingo.","El lunes ya valía más, y vos tenías menos."], // Vender dólares para frenar al blue
  [45,"Las fábricas aceleran y hay de todo.","Importan para guardar, por las dudas."], // Liberar importaciones
 ],
 [ // 7. El día después de las primarias
  [40,"El salto queda ahí y el giro entra completo.","Los precios suben casi tanto como el dólar."], // Devaluar 22% y cobrar
  [25,"Los precios se calman y el Fondo espera.","Sin giro y sin dólares, todos esperan lo peor."], // No devaluar y perder el giro
  [35,"El sistema aguanta y entran más dólares.","Todos descubren cómo comprar el barato."], // Dos dólares oficiales
 ],
 [ // 8. Los sueldos corren de atrás
  [50,"El alivio se siente en la caja del súper.","La devolución llega y los precios ya se la comieron."], // Devolver IVA y bajar Ganancias
  [50,"Alcanza para pasar el mes.","Muchas empresas no lo pagan."], // Bono por única vez
  [40,"La inflación afloja y algunos lo reconocen.","Las encuestas caen y el gasto igual no baja."], // Cuidar la caja
 ],
 [ // 9. El blue pasa los $1.000
  [25,"El precio afloja unos días.","El blue sube, y ahora también se esconde."], // Operativos y controles
  [35,"La venta sorprende y la brecha se achica.","Vendés, compran, y al otro día está igual."], // Vender dólares financieros
  [40,"Bastantes prefieren la tasa.","Una tasa así suena a despedida."], // Subir la tasa
 ],
 [ // 10. Falta nafta y hay balotaje
  [60,"Los barcos descargan y las colas desaparecen.","Pagaste uno y hay tres más esperando."], // Pagarles a los barcos
  [40,"Vuelve la nafta y el enojo dura poco.","Sube la nafta, y todo lo que viaja en camión."], // Dejar subir la nafta
  [45,"Las petroleras abastecen y no pasa a mayores.","Las petroleras contestan con abogados."], // Obligar a abastecer
 ],
],
2027:[
 [ // 1. El 9 de enero vencen US$ 4.400 millones
  [60,"El mercado lo ve como una señal y afloja.","Lo daban por hecho. Ahora preguntan por julio."], // Pagar con reservas
  [60,"Los bancos cierran rápido y en buenas condiciones.","Los bancos piden más garantías y se filtra."], // Pedirles a los bancos
  [45,"Hay más interesados que bonos.","Compran pocos, y te cobran la necesidad."], // Emitir un bono caro
 ],
 [ // 2. Tarifas: ¿quién paga la luz, el gas y el colectivo?
  [50,"La boleta sube y el enojo dura poco.","La boleta llega junto con las expensas y el colegio."], // Actualizar todo ahora
  [65,"Los aumentos chicos pasan casi sin ruido.","Son chicos, pero la gente los suma."], // Subir un poco cada mes
  [45,"El alivio se nota y el atraso todavía no.","El mercado hace la cuenta del atraso antes que vos."], // Congelar hasta después de votar
 ],
 [ // 3. Llega la cosecha. ¿Qué hacés con el dólar?
  [60,"El campo vende y el dólar no es noticia.","El campo espera algo mejor y vende con cuentagotas."], // Seguir como hasta ahora
  [40,"El campo vende todo y los precios suben menos de lo temido.","Los precios suben a la par del dólar."], // Dejarlo subir
  [45,"La inflación baja y lo sienten en el súper.","Todos viajan y compran afuera con tu dólar barato."], // Dejarlo quieto
 ],
 [ // 4. Paritarias: los gremios quieren recuperar lo perdido
  [40,"Los gremios firman y la inflación afloja.","Hay paros sueltos y acuerdos por abajo de la mesa."], // Ponerles un techo
  [50,"Los sueldos recuperan y los precios casi no se mueven.","Cada paritaria se traslada a la góndola."], // Que negocien libremente
  [60,"El bono llega a tiempo y el gasto queda ahí.","El bono llega y ya piden que sea para siempre."], // Dar un bono por única vez
 ],
 [ // 5. La actividad no arranca y te piden que aflojes
  [55,"El mercado lo premia con menos riesgo país.","El mercado ya lo esperaba. La calle, no."], // Cuidar el superávit
  [50,"El campo saca lo que guardaba.","El campo pide que bajen un poco más antes de vender."], // Bajar retenciones
  [45,"La gente gasta y las obras se ven.","Se va en precios antes de llegar a la obra."], // Subir jubilaciones y obra pública
 ],
 [ // 6. Vence una montaña de deuda en pesos
  [60,"Renuevan casi todos.","Renuevan, pero solo a treinta días."], // Pagar más tasa
  [55,"El que dudaba se tranquiliza.","El mercado lee que vos también dudás."], // Ofrecer bonos atados al dólar
  [45,"El crédito vuelve y las ventas también.","Los pesos que sobran van al dólar."], // Renovar solo una parte
 ],
 [ // 7. Julio: vencen US$ 6.000 millones
  [45,"Los bonos se vendieron. Cuanto más bajo el riesgo, más te prestaron.","Nadie compró. Mañana es tapa de todos los diarios."], // Salir a Wall Street
  [45,"Aceptan esperar y nadie habla de default.","Le ponés voluntario y el mercado lee reestructuración."], // Proponer un canje voluntario
  [60,"El Fondo gira y pide menos de lo temido.","El Fondo gira y pide todo antes de votar."], // Usar el swap y llamar al Fondo
 ],
 [ // 8. Los gobernadores piden plata
  [50,"Protestan un día y arman su presupuesto.","Se juntan todos contra vos en el Congreso."], // Decirles que no
  [50,"Salen las leyes y se nota.","Cobran, y votan otra cosa."], // Repartir fondos por votos
  [55,"Colocan bien y te venden los dólares.","Colocan caro, y el mercado te lo cuenta a vos."], // Dejar que tomen deuda afuera
 ],
 [ // 9. Faltan semanas para votar y todos compran dólares
  [40,"La venta convence y todos se calman.","Compran todo y piden más."], // Vender reservas
  [45,"Muchos se quedan en pesos hasta votar.","La tasa frena las ventas y no frena al dólar."], // Subir la tasa de interés
  [40,"La corrida se corta y se discute poco.","Vuelve la brecha y vuelven los recuerdos."], // Limitar la compra de dólares
 ],
 [ // 10. Vence el Bonar 2027, a días de votar
  [60,"Cumplir en la peor semana vale doble.","Cumpliste, y el diario habla de lo poco que queda."], // Pagar todo en efectivo
  [50,"Aceptan más de los que pensabas.","Los que no aceptan hacen mucho ruido."], // Cambiarlo por un bono a 2029
  [55,"El campo aprovecha y vende rápido.","Venden una parte y el resto pide que lo repitas."], // Un dólar especial para el campo
 ],
],
};
const AJUSTE={
 // Cada efecto tiene un número base; el resultado lo multiplica. Con base +20 de apoyo y fuerza 1,5: +30 si sale bien, +2 si sale mal.
 bien:{pierde:.6},           // si sale bien, lo malo duele 40% menos
 mal:{gana:.1,pierde:1.6}, // si sale mal, lo bueno casi no llega y lo malo duele 60% más
 prestamo:.4,                // si firmaste un préstamo, la plata entra igual, pero queda menos
 fuerza:{1890:1.84,1952:1.69,1959:1.44,1975:3,1985:2.15,1989:2.69,2001:2.02,2018:1.78,2023:2.03,2027:0.89},        // cuánto se multiplica lo bueno cuando sale bien, por nivel: más alto = nivel más fácil
 estado:.5,                  // cuánto mueve la probabilidad cómo venís: hasta 25 puntos para cada lado
 min:8,max:92,               // nunca es seguro ni imposible
 humor:3};                   // apoyo que suma o resta una decisión sin otros efectos

/* De acá para abajo, el motor. No hace falta tocarlo para calibrar. */
const conG=typeof G!='undefined',azarDe=(q,i)=>AZAR[NIV.a][q][i];
// Qué tan bien venís parado, comparado con el curso esperable de ese mes: en los niveles históricos, lo que pasó de verdad.
const CURSO={2001:{R:[21,14],risk:[950,2300],sup:[46,24],e:[1.6,40],n:10},2027:{R:[12.2,6],risk:[791,900],sup:[50,40],e:[2.4,9],n:12}}[NIV.a];
function respaldo(s){const t=(x,l=30)=>cl(x,-l,l);let c;
 if(conG){const v=k=>s.v[k]||0;c={sup:t(v('sup')*.8),conf:t(v('conf')*.8),R:t(v('R')/(G.sR||1)*12)}}
 else{const z=k=>CURSO[k][0]+(CURSO[k][1]-CURSO[k][0])*s.m/CURSO.n;c={sup:t((s.sup-z('sup'))*.8),conf:t((z('risk')-s.risk)/CURSO.e[1]),R:t((s.R-z('R'))*CURSO.e[0])}}
 return{c,d:cl(c.sup+c.conf+c.R,-50,50)}}
function chance(s,q,i){const r=respaldo(s);return{p:Math.round(cl(azarDe(q,i)[0]+r.d*AJUSTE.estado,AJUSTE.min,AJUSTE.max)),r}}
const palabra=p=>p>=60?['Suele salir bien','r3']:p>=30?['Puede salir bien o mal','r2']:['Suele salir mal','r1'];
function motivo(ok,r){const N={sup:['apoyo de la gente','poco apoyo de la gente'],conf:['la confianza de los inversores','poca confianza de los inversores'],R:['plata en la caja','poca plata en la caja']},
 [k,v]=Object.entries(r.c).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))[0],n=N[k][v>0?0:1];
 if(Math.abs(r.d)<8||Math.sign(v)!=Math.sign(r.d))return'Podía salir de cualquiera de las dos formas.';
 return ok?(r.d>0?'Ayudó tener '+n+'.':'Salió bien aunque tenías '+n+'.'):(r.d>0?'Salió mal aunque tenías '+n+'.':'Te perjudicó tener '+n+'.')}
const SIGNO={R:1,D:1,risk:-1,def:-1,des:-1,sup:1,k:-1,fx:-1,shock:1,rx:-1,rp:-1,dd:-1,vk:-1,inf:-1,act:1,flow:1,ix:-1,ip:-1,ap:1,runK:-1,crawl:-1};
const elegir0=elegir,mes0=mes,copia=s=>JSON.parse(JSON.stringify(s));
// Multiplicador de un efecto según el resultado. b: el efecto es bueno; pre: es plata de un préstamo.
function factor(s,ok,b,pre){const F=ok?(b?AJUSTE.fuerza[NIV.a]||1.5:AJUSTE.bien.pierde):b?(pre?AJUSTE.prestamo:AJUSTE.mal.gana):AJUSTE.mal.pierde;return 1+(F-1)*(s.a.sue??100)/100}
// La deuda que firmás y la devaluación que elegís no dependen de la suerte.
const parte=(s,e,k,ok)=>{const b=e[k]*BUENO[k]>0;return k=='later'||(k=='dol'&&!b)?e[k]:e[k]*factor(s,ok,b,k=='R'&&e.later>0)};
function aplica(s,i,ok){const o=D[s.picks.length].o[i];s.suerte=ok;
 if(conG){const f=(s.a.efe??100)/100;elegir0(s,i);for(const k in o.e)if(k!='later')s.b[k]=(s.b[k]||0)+(parte(s,o.e,k,ok)-o.e[k])*f;return}
 const a={...s},caja=NIV.a=='2027';let toco=0;elegir0(s,i);const tocaR=caja&&s.R!=a.R,pre=s.later>a.later;
 for(const k in SIGNO){const d=s[k]-a[k];if(!d)continue;toco=1;if((caja&&k=='R')||(tocaR&&(k=='shock'||k=='flow')))continue;s[k]=a[k]+d*factor(s,ok,d*SIGNO[k]>0,pre&&k=='shock')}
 if(!toco)s.sup+=ok?AJUSTE.humor:-AJUSTE.humor}
// ---- Impacto sobre cada indicador: [si sale bien, si sale mal] ----
const CAMPO={reservas:['R',1,.2],depositos:['D',1,.25],riesgo:['risk',-1,5],deficit:['def',-1,.015],desempleo:['des',-1,.03],apoyo:['sup',1,.5],dolar:['tc',-1,3],inflacion:['inf',-1,.02],actividad:['act',1,.02],deuda:['later',-1,.05]};
const mas=(x,t)=>(x>0?'+':'−')+t,num=x=>{x=Math.abs(x);return x>=30?String(Math.round(x)):x>=10?f1(x).replace(',0',''):x>=1?f1(x):x.toFixed(2).replace('.',',').replace(/0$/,'')};
function fmt(k,x){if(!conG)return mas(x,k=='riesgo'||k=='apoyo'||k=='dolar'?Math.round(Math.abs(x)).toLocaleString('es-AR'):num(x));
 return mas(x,k=='dol'?Math.round(Math.abs(x))+'%':k=='sup'||(k=='conf')||k=='x'?String(Math.round(Math.abs(x))):num(x))}
function arma(k,n,g,min,a,b){const v=x=>Math.abs(x)<min?null:{t:fmt(k,x),c:x*g>0?'up':'dn'};a=v(a);b=v(b);return a||b?{k,n,a:a||{t:'0',c:''},b:b||{t:'0',c:''}}:null}
const nomG=k=>k=='later'?'Deuda':NOMB[k],esc=(k,x)=>k=='conf'&&G.cm?x*G.cm.b:x,sg=k=>k=='conf'&&G.cm?-1:BUENO[k];
const minG=k=>k=='R'?.02:k=='inf'||k=='act'?.02:k=='later'?.01:.5;
const difer=(z,w)=>{mes0(z);mes0(w);return Object.fromEntries(Object.entries(CAMPO).map(([k,c])=>[k,z[c[0]]-w[c[0]]]))};
function impacto(s,i){const q=s.picks.length;let r;
 if(conG){const e=D[q].o[i].e,f=(s.a.efe??100)/100;r=Object.keys(e).filter(k=>e[k]&&nomG(k)).map(k=>arma(k,nomG(k),sg(k),minG(k),esc(k,parte(s,e,k,true)*f),esc(k,parte(s,e,k,false)*f)));const h=[...G.hud,'later'];r=r.filter(Boolean).sort((a,b)=>(h.indexOf(a.k)+99)%99-(h.indexOf(b.k)+99)%99)}
 else{const x=ok=>{const z=copia(s);aplica(z,i,ok);return difer(z,copia(s))},A=x(true),B=x(false),n=Object.fromEntries(NIV.hud(s).map(h=>[h[0],h[1]]));n.deuda='Deuda';
  r=Object.keys(CAMPO).filter(k=>n[k]).map(k=>arma(k,n[k],CAMPO[k][1],CAMPO[k][2],A[k],B[k])).filter(Boolean)}
 return r}
// Las palancas no tienen azar: un solo número.
function impactoPalanca(s,p){if(s.used)return null;
 if(conG){const n=s.uses[p]||0,e=L[p].e;return Object.keys(e).filter(nomG).map(k=>{const v=k=='later'&&0||e[k]*(e[k]*BUENO[k]>0?[1,.65,.4,.25][Math.min(3,n)]:1+n*.25);return arma(k,nomG(k),sg(k),minG(k),esc(k,v),esc(k,v))}).filter(Boolean)}
 const z=copia(s);palanca(z,p);const d=difer(z,copia(s)),n=Object.fromEntries(NIV.hud(s).map(h=>[h[0],h[1]]));n.deuda='Deuda';return Object.keys(CAMPO).filter(k=>n[k]).map(k=>arma(k,n[k],CAMPO[k][1],CAMPO[k][2],d[k],d[k])).filter(Boolean)}
const rango=x=>`<b class="${x.a.c}">${x.a.t}</b>${x.a.t==x.b.t?'':` / <b class="${x.b.c}">${x.b.t}</b>`}`;
const pildoras=l=>l.map(x=>`<span class="pil">${x.n} ${rango(x)}</span>`).join('');
elegir=function(s,i){const q=s.picks.length,{p,r}=chance(s,q,i),ok=rnd(s)*100<p,efe=impacto(s,i);aplica(s,i,ok);s.res={ok,p,q,i,por:motivo(ok,r),efe};(s.sal||=[])[q]=ok};
mes=function(s){mes0(s);if(s.res){s.news[0].res=s.res;s.res=null}};
BASE.sue=100;NIV.perillas.push(['sue','Cuánto pesa la suerte en cada decisión',50,150,5]);
{const f=NIV.fperilla;NIV.fperilla=(k,v)=>k=='sue'?v+'%':f(k,v)}
// Cada indicador, antes y después del mes.
function cambios(s,n){const a={...s,...n.p},A=NIV.hud(a),B=NIV.hud(s);return B.map((b,i)=>{const[k,g]=conG?[b[0],BUENO[b[0]]]:CAMPO[b[0]],x=(s[k]-a[k])*g;return{n:b[1],a:A[i][2],b:b[2],c:A[i][2]==b[2]?'':x>0?'up':'dn',hot:b[3]}})}
const probas=()=>`<details class="prob"><summary>Probabilidades de cada decisión</summary><p>Es la chance de que salga bien. Sube o baja hasta 25 puntos según el apoyo, la confianza y las reservas que tengas.</p>${D.map((d,q)=>`<h3>${d.t}</h3><ul>${d.o.map((o,i)=>`<li><span>${o.t}</span><b>${azarDe(q,i)[0]}%</b></li>`).join('')}</ul>`).join('')}</details>`;
document.head.insertAdjacentHTML('beforeend',`<style>
.rie{display:inline-block;font-size:13px;font-weight:700;line-height:1.2;border-radius:6px;padding:3px 8px;margin:3px 0 4px;color:#fff}.r3{background:#17675d}.r2{background:#8a5a00}.r1{background:#b8301a}
#sheet .cual{color:var(--mut);font-weight:700;font-size:14.5px}#sheet .sello{display:inline-block;font:700 21px/1 'Bitter',Georgia,serif;border-radius:10px;padding:10px 16px;margin:14px 0 10px;color:#fff;animation:sello .35s .7s cubic-bezier(.3,1.6,.5,1) backwards}
.sello.si{background:#17675d}.sello.no{background:#b8301a}@keyframes sello{from{transform:scale(1.9);opacity:0}}
#sheet .relato{font-size:17px;line-height:1.35;font-weight:600;animation:ap .4s 1.15s backwards}#sheet .por{margin-top:8px;color:var(--mut);animation:ap .4s 1.6s backwards}
@keyframes ap{from{opacity:0;transform:translateY(8px)}}#sheet .efe,#sheet .camb{list-style:none;margin:14px 0 16px;padding:0}#sheet .efe li{display:flex;justify-content:space-between;gap:12px;align-items:baseline;border-top:1px solid var(--line);padding:8px 0;animation:ap .4s calc(2s + var(--i)*.3s) backwards}#sheet .efe b{font-weight:700}#sheet .efe span{text-align:right;font-size:14.5px;color:var(--mut)}
#sheet .noti{background:var(--card);border-radius:12px;padding:10px 13px;margin-top:10px}#sheet .noti b{display:block;font-size:13.5px;color:var(--mut)}
#sheet .camb li{display:grid;grid-template-columns:1fr auto 18px auto;gap:8px;align-items:center;border-top:1px solid var(--line);padding:9px 0;font-variant-numeric:tabular-nums;animation:ap .4s calc(.35s + var(--i)*.28s) backwards}#sheet .camb s{text-decoration:none;color:var(--mut)}#sheet .camb svg{width:18px;height:12px;fill:none;stroke:var(--mut);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#sheet .camb strong{font:700 18px/1 'Bitter',Georgia,serif;min-width:74px;text-align:right}#sheet .camb em{font-style:normal;font-size:13px;font-weight:700;color:var(--bad);display:block}
#sheet .b{position:sticky;bottom:0}.prob{margin:18px 0}.prob summary{font-weight:700;min-height:44px;display:flex;align-items:center;cursor:pointer;text-decoration:underline;text-underline-offset:4px}.prob h3{font-size:15.5px;margin:14px 0 2px}.prob ul{list-style:none;margin:0;padding:0}.prob li{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding:6px 0;font-size:14.5px}
.pil{display:inline-block;white-space:nowrap;background:var(--bg);color:var(--ink);border-radius:7px;padding:3px 8px;margin:3px 4px 0 0;font-size:13.5px;font-variant-numeric:tabular-nums}.leyenda{font-size:13.5px;margin-top:4px}
#hud .toca{background:#2a4d85}#hud .toca svg{display:none}#hud .toca span{font-size:11px;letter-spacing:-.02em}#hud i{display:block;font-style:normal;font-size:12px;font-weight:700;line-height:1.2;font-variant-numeric:tabular-nums;white-space:nowrap}#hud i.up{color:#7fe0c6}#hud i.dn{color:#ffb0a0}
#sheet .efe strong{font:700 18px/1 'Bitter',Georgia,serif;display:block}
</style>`);
