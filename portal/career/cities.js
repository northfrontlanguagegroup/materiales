// Stable indices 0–5 also identify saved trips. Each fictional stop has a dispatch
// exchange and a conversation at receiving. Shuffle a copy of options before play.
const careerCities=[
  {
    city:'Dallas',region:'Texas',code:'TX',cargo:'Autopartes',need:0,fee:40,
    landmark:'Reunion Tower',local:'Desde 1978, la esfera que en Dallas llaman “The Ball” forma parte de la silueta de la ciudad.',
    source:'https://reuniontower.com/about/',load:'auto parts',stop:'Gate 3 · Dock 14',
    radio:{
      message:'Dallas update. Use Gate 3 instead of Gate 2. Your dock is still 14.',
      task:'Confirma por dónde entras y en cuál andén entregas.',
      options:['Gate 3, Dock 14.','Gate 2, Dock 14.','Gate 14, Dock 3.'],
      why:'“Instead of” significa “en lugar de”. Cambió la entrada (gate), pero “still” indica que sigue el mismo andén (dock).',
      hint:'Distingue qué cambió y qué sigue igual.',
      advanced:{
        message:'Your 10 a.m. slot at Dock 14 stands. Only the gate changed from 2 to 3.',
        task:'Confirma el cambio sin pedir otra cita.',
        options:['I’ll use Gate 3 and keep the 10 a.m. slot at Dock 14.','I’ll use Gate 3 once you reschedule my 10 a.m. slot.','I’ll keep Gate 2 and report to Dock 3 at 10 a.m.'],
        why:'Aquí “stands” significa “sigue en pie”. “Only” limita el cambio a la entrada. “Reschedule” implicaría mover la cita.',
        hint:'¿Qué dato cambió y cuáles siguen igual?'
      }
    },
    dock:{
      message:'Good morning. Are you picking up or delivering? What are you hauling?',
      task:'Vas a dejar la carga de este viaje. Contesta las dos preguntas.',
      options:['I’m delivering auto parts.','I’m picking up auto parts.','I’m delivering furniture.'],
      why:'“Deliver” es entregar y “pick up” es recoger. Para contestar “What are you hauling?” nombra tu carga después del verbo.',
      hint:'Piensa en el sentido del viaje y en el nombre de la carga.',
      advanced:{
        message:'The screen shows a pickup at Dock 14. What are you here for?',
        task:'Aclara con cortesía qué vienes a hacer y qué traes.',
        options:['I’m here to deliver auto parts. Could you check the entry?','I’m here for the auto parts pickup. Could you confirm it?','I’ve delivered the auto parts already. Can I leave?'],
        why:'“I’m here to” presenta tu propósito. “I’ve delivered” afirma que ya completaste la entrega, mientras que “pickup” invierte la operación.',
        hint:'Distingue lo que vienes a hacer de lo que ya hiciste.'
      }
    }
  },
  {
    city:'Houston',region:'Texas',code:'TX',cargo:'Equipo de refrigeración',need:0,fee:45,
    landmark:'Space Center Houston',local:'En Independence Plaza, una réplica del transbordador Independence descansa sobre el avión original NASA 905.',
    source:'https://spacecenter.org/exhibits-and-experiences/independence/',load:'refrigeration equipment',stop:'Gate B · Dock 6',
    radio:{
      message:'Your appointment is at 9:30 a.m. Check in at Gate B fifteen minutes early.',
      task:'¿A qué hora te registras?',
      options:['I’ll check in at 9:15 a.m.','I’ll check in at 9:30 a.m.','I’ll check in at 9:45 a.m.'],
      why:'“Fifteen minutes early” significa un cuarto de hora antes. La cita es a las 9:30 y el registro a las 9:15.',
      hint:'“Early” indica que debes restar tiempo.',
      advanced:{
        message:'Noon appointment moved up 30 minutes. Gate B check-in opens a quarter of an hour before.',
        task:'Indica cuándo abre el registro y a qué hora quedó la cita.',
        options:['Check-in opens at 11:15 a.m. for an 11:30 a.m. slot.','Check-in opens at 11:45 a.m. for a noon slot.','Check-in opens at 12:15 p.m. for a 12:30 p.m. slot.'],
        why:'“Moved up” adelanta la cita media hora desde el mediodía. A las 11:30 resta “a quarter of an hour”, otros 15 minutos.',
        hint:'Empieza al mediodía y aplica los cambios en orden.'
      }
    },
    dock:{
      message:'We have two loads for Dock 6. Is yours frozen food or refrigeration equipment?',
      task:'Identifica la mercancía de tu viaje.',
      options:['I have refrigeration equipment.','I have frozen food.','I have both loads.'],
      why:'“Equipment” son aparatos o maquinaria. “Frozen food” es comida congelada. En inglés “equipment” es incontable y va sin “an”.',
      hint:'¿Transportas aparatos o el producto que enfrían?',
      advanced:{
        message:'Receiving listed your load as refrigerated goods. Is that right?',
        task:'Corrige la descripción sin suponer qué tipo de caja traes.',
        options:['It’s refrigeration equipment, not refrigerated goods.','It’s refrigerated food in a temperature-controlled trailer.','The trailer is refrigerated, but the shipment is empty.'],
        why:'“Refrigeration equipment” es equipo para enfriar. En “refrigerated goods”, el participio describe mercancía que se mantiene fría. No conocemos el tipo de caja.',
        hint:'Piensa en la mercancía y para qué sirve.'
      }
    }
  },
  {
    city:'Tulsa',region:'Oklahoma',code:'OK',cargo:'Herramientas',need:1,fee:50,
    landmark:'Golden Driller',local:'Cerca de la Ruta 66, el Golden Driller apoya la mano en una torre de perforación y recuerda el pasado petrolero de Tulsa.',
    source:'https://web1.travelok.com/listings/view.profile/id.16498',load:'tools',stop:'Gate 5 · Dock 16',
    radio:{
      message:'Your reference number is 601. Your dock is sixteen. Please read back the dock number.',
      task:'Repite únicamente el número de andén en inglés.',
      options:['Dock sixteen.','Dock sixty.','Dock six oh one.'],
      why:'“Sixteen” es 16 y “sixty” es 60. Fíjate en “-teen” y “-ty”. El 601 es la referencia, no el andén.',
      hint:'“Read back” pide repetir un dato para confirmarlo.',
      advanced:{
        message:'The text listed Dock 60 in error. Correction: “one six.” Reference 601 is unaffected.',
        task:'Confirma el andén corregido y el número de referencia.',
        options:['Dock sixteen, reference six oh one.','Dock sixty, reference six oh one.','Dock sixteen, reference six one zero.'],
        why:'“In error” descarta el dato anterior. “One six” dicta 1 y 6 por separado. “Unaffected” conserva la referencia original.',
        hint:'Revisa cuál número se corrigió y cuál sigue igual.'
      }
    },
    dock:{
      message:'How many boxes of tools do you have? Your packing list says 8 boxes on 2 pallets.',
      task:'Contesta en la unidad que pidió el encargado.',
      options:['I have eight boxes.','I have two boxes.','I have eight pallets.'],
      why:'“How many boxes?” pide contar cajas. “On two pallets” explica sobre cuántas tarimas van las ocho cajas.',
      hint:'Observa el sustantivo que sigue a “how many”.',
      advanced:{
        message:'I counted seven boxes on two pallets. Your list shows eight boxes. Do the counts match?',
        task:'Explica la diferencia y pide otro conteo sin culpar a nadie.',
        options:['We’re one box short by that count. Could we count again?','There’s one extra box. Could we check the pallets?','Both counts match because we have two pallets.'],
        why:'“One box short” expresa que falta una caja. “By that count” aclara que el resultado depende del conteo, sin atribuir culpas.',
        hint:'Compara las cajas y luego pide verificar la cantidad.'
      }
    }
  },
  {
    city:'Albuquerque',region:'Nuevo México',code:'NM',cargo:'Material de construcción',need:2,fee:55,
    landmark:'Sandia Peak Tramway',local:'El teleférico sube desde Albuquerque a la cresta de las montañas Sandía en unos 15 minutos.',
    source:'https://sandiapeak.com/about/',load:'building materials',stop:'North Gate · Dock 8',
    radio:{
      message:'The south gate is for employees only. All deliveries check in at the north gate before going to Dock 8.',
      task:'Confirma el orden de tus dos paradas.',
      options:['First the north gate, then Dock 8.','First Dock 8, then the north gate.','First the south gate, then Dock 8.'],
      why:'“Employees only” limita el acceso a empleados. “Before” marca qué va primero. Puedes repetir la secuencia con “first” y “then”.',
      hint:'Busca la instrucción que aplica a “deliveries”.',
      advanced:{
        message:'Unless you’ve checked in online, visit the north gate before Dock 8. Online check-in still pending.',
        task:'Confirma el orden de tus paradas según tu registro.',
        options:['I’ll check in at the north gate before reporting to Dock 8.','I’ll go straight to Dock 8 because I started the form.','I’ll report to Dock 8 and check in at the gate afterward.'],
        why:'“Unless” introduce una excepción. “Pending” indica que el registro sigue pendiente, así que todavía no cumples la condición para omitirlo.',
        hint:'¿Basta con empezar el trámite para cumplir la condición?'
      }
    },
    dock:{
      message:'Did you bring the packing list? I need a copy for Dock 8.',
      task:'Sí la traes. Ofrécele una copia de la lista de empaque.',
      options:['Yes, here’s a copy of the packing list.','Yes, here’s my delivery appointment.','No, I left the list in Laredo.'],
      why:'“Here’s” significa “aquí tiene” al entregar algo. “Packing list” enumera la mercancía. “Appointment” se refiere a la cita.',
      hint:'Busca el documento específico que pidió.',
      advanced:{
        message:'Leave a packing list copy. Hold on to the original in case the office requests it.',
        task:'Confirma quién se queda con cada documento.',
        options:['I’ll leave you a copy and keep the original with me.','I’ll keep the copy and hand over the original.','I’ll leave both documents with the office for now.'],
        why:'“Hold on to” significa conservar. El pronombre “it” retoma “the original”. “In case” anticipa una posible petición posterior.',
        hint:'Fíjate en qué documento te piden conservar.'
      }
    }
  },
  {
    city:'Phoenix',region:'Arizona',code:'AZ',cargo:'Paneles solares',need:4,fee:60,
    landmark:'Desert Botanical Garden',local:'Los senderos del jardín muestran cómo las plantas del desierto de Sonora sobreviven al calor y a la sequía.',
    source:'https://dbg.org/visit/explore-the-garden/',load:'solar panels',stop:'Gate C · Dock 12',
    radio:{
      message:'Your delay is 20 minutes. Your original ETA was 2:10 p.m. Text us your new ETA for Gate C.',
      task:'Manda tu nueva hora estimada de llegada.',
      options:['My new ETA is 2:30 p.m.','My new ETA is 1:50 p.m.','My new ETA is 2:10 p.m.'],
      why:'“ETA” es la hora estimada de llegada. “Delay” es un retraso, así que suma 20 minutos a la hora inicial.',
      hint:'Si llevas retraso, llegarás más tarde.',
      advanced:{
        message:'They’ll hold Dock 12 until 2:45 p.m. Your ETA has slipped from 2:20 to 2:55.',
        task:'Pregunta si aún te reciben sin darlo por hecho.',
        options:['My ETA is 2:55. Could you hold the dock for ten more minutes?','My ETA is 2:55. Thanks for confirming the extension.','I’ll be there by 2:45, so I won’t need an extension.'],
        why:'“Has slipped” indica que la llegada se retrasó. “Could you hold…?” solicita una prórroga. “Thanks for confirming” daría por hecho el permiso.',
        hint:'Compara tu nueva hora de llegada con el límite del andén.'
      }
    },
    dock:{
      message:'One label is hard to read. Can you spell the word “solar” for me?',
      task:'Deletrea la primera palabra de tu carga en inglés.',
      options:['S-O-L-A-R.','S-O-L-E-R.','S-O-R-A-L.'],
      why:'“Spell” pide las letras una por una. La cuarta letra de “solar” es A. En inglés, A suena parecido a “ei” y E a “i”.',
      hint:'Mira la vocal antes de la última letra.',
      advanced:{
        message:'I can’t make out the last two digits. Does the label say 13 or 30?',
        task:'Tu copia dice 13. Repite el número de dos maneras.',
        options:['Thirteen. That’s one three.','Thirty. That’s three zero.','Thirteen. That’s three one.'],
        why:'“Make out” es lograr distinguir algo. Repetir “thirteen” como “one three” evita confundirlo con “thirty” o invertir las cifras.',
        hint:'Verifica que el número completo y las cifras por separado coincidan.'
      }
    }
  },
  {
    city:'Los Ángeles',region:'California',code:'CA',cargo:'Electrónica',need:6,fee:70,
    landmark:'Griffith Observatory',local:'En 1935, las nubes obligaron al público a esperar tres días tras la inauguración para mirar por el telescopio Zeiss.',
    source:'https://griffithobservatory.lacity.gov/exhibits/telescopes/zeiss-telescopes/',load:'electronics',stop:'Gate 7 · Dock 21',
    radio:{
      message:'Your load number is LA-210. Give Gate 7 your appointment number, LA-120, when you check in.',
      task:'Dale a la caseta el dato solicitado.',
      options:['My appointment number is LA-120.','My appointment number is LA-210.','My load number is LA-120.'],
      why:'“Appointment number” identifica la cita y “load number” identifica el viaje de carga. Aquí piden la cita y las cifras van en orden 1, 2, 0.',
      hint:'Identifica el tipo de número antes de elegir las cifras.',
      advanced:{
        message:'Quote LA-120 at Gate 7. It supersedes appointment code LA-102. Your load ID remains LA-210.',
        task:'Confirma los dos códigos vigentes y para qué sirven.',
        options:['I’ll quote LA-120 at the gate and keep LA-210 as the load ID.','I’ll quote LA-102 at the gate and keep LA-210 as the load ID.','I’ll quote LA-210 at the gate and replace the load ID with LA-120.'],
        why:'“Supersedes” indica que la nueva referencia sustituye a la anterior. “Quote” aquí significa proporcionar un código, no cotizar un precio.',
        hint:'Solo cambió uno de los dos tipos de referencia.'
      }
    },
    dock:{
      message:'Did you get a signed copy of the delivery receipt at Dock 21?',
      task:'Ya tienes la copia, pero le falta la firma. Pídela con cortesía.',
      options:['I have the copy. Could you sign it, please?','I have the signed copy. Thank you.','I don’t have a copy. Could you print one?'],
      why:'“Signed” indica que ya lleva firma. “Could you sign it?” pide firmar la copia que tienes. “Print” solo pide imprimir.',
      hint:'Elige el verbo que expresa la acción pendiente.',
      advanced:{
        message:'I emailed your receipt for Dock 21. Does that settle everything?',
        task:'El archivo llegó sin firma. Confirma que lo recibiste y pide una copia firmada.',
        options:['I got the file, but it’s unsigned. Could you send a signed copy?','I haven’t received your email. Could you resend the same file?','That settles it. The signed copy came through.'],
        why:'“Unsigned” describe un documento sin firma. “I got the file” confirma la recepción del archivo sin dar el asunto por resuelto.',
        hint:'Distingue lo que ya recibiste de lo que aún falta.'
      }
    }
  },
  {
    city:'San Antonio',region:'Texas',code:'TX',cargo:'Calzado',need:0,fee:40,
    landmark:'The Alamo',local:'La iglesia de El Álamo fue parte de una misión española antes de la batalla de 1836.',
    source:'https://www.thealamo.org/visit/whats-at-the-alamo/alamo-church',load:'footwear',stop:'Gate A · Dock 4',
    radio:{
      message:'Footwear deliveries go to Dock 4. Clothing deliveries go to Dock 9. Both use Gate A.',
      task:'¿Qué andén te toca según tu carga?',
      options:['I’m taking footwear to Dock 4.','I’m taking footwear to Dock 9.','I’m taking clothing to Dock 4.'],
      why:'“Footwear” agrupa zapatos y otros tipos de calzado. “Clothing” se refiere a prendas de vestir. El mensaje asigna un andén a cada categoría.',
      hint:'“Foot” significa pie. Busca la categoría que corresponde.',
      advanced:{
        message:'All deliveries use Gate A. Clothing goes to Dock 9, except footwear, which goes to Dock 4.',
        task:'Confirma la entrada y el andén para tu carga.',
        options:['I’ll check in at Gate A for the footwear delivery at Dock 4.','I’ll skip Gate A since footwear is handled separately.','I’ll check in at Gate A and deliver the footwear to Dock 9.'],
        why:'“Except” excluye el calzado de la asignación al andén 9. La regla general de entrada por Gate A sigue vigente para todos.',
        hint:'Fíjate en qué regla tiene una excepción y cuál aplica a todos.'
      }
    },
    dock:{
      message:'Where did you pick up this load of footwear?',
      task:'Diles en qué ciudad recogiste la carga.',
      options:['I picked it up in Laredo.','I’m delivering it in San Antonio.','I picked it up at 7 a.m.'],
      why:'“Where” pide un lugar. “Did you pick up” pregunta por el origen en pasado. Al responder, usa “picked it up” con “it” en medio.',
      hint:'Piensa en el inicio del viaje.',
      advanced:{
        message:'Our records show San Antonio as the origin and Laredo as the destination. Correct?',
        task:'Corrige los dos datos con cortesía.',
        options:['I believe they’re reversed. I loaded in Laredo for delivery in San Antonio.','That’s correct. I loaded in San Antonio for delivery in Laredo.','Only the destination is wrong. Both entries should say San Antonio.'],
        why:'“They’re reversed” señala que los datos están intercambiados. “Loaded in” identifica el origen y “for delivery in” el destino.',
        hint:'Las ciudades son correctas. Revisa dónde cargaste y dónde entregas.'
      }
    }
  },
  {
    city:'El Paso',region:'Texas',code:'TX',cargo:'Arneses eléctricos',need:1,fee:50,
    landmark:'Franklin Mountains',local:'Las montañas Franklin dominan el río Bravo y enmarcan el histórico Paso del Norte.',
    source:'https://tpwd.texas.gov/state-parks/franklin-mountains/history/',load:'wiring harnesses',stop:'West Gate · Dock 11',
    radio:{
      message:'Please call the west gate when you arrive. Send the paperwork by email before you arrive.',
      task:'Elige el plan que respeta los dos momentos del mensaje.',
      options:['I’ll email the paperwork first and call when I arrive.','I’ll call first and email the paperwork after I arrive.','I’ll call and email everything after I arrive.'],
      why:'“When I arrive” significa al llegar. “Before I arrive” significa antes de llegar. Para expresar futuro con “when”, aquí usamos “I arrive” en presente.',
      hint:'Separa el momento del correo del momento de la llamada.',
      advanced:{
        message:'Skip the west gate call on arrival provided they’ve acknowledged your paperwork. No reply yet.',
        task:'Ya enviaste los documentos. Explica si debes llamar y por qué.',
        options:['I’ll call on arrival unless they confirm receipt first.','I can skip the call because the paperwork was sent.','I’ll call only if they acknowledge the email before I arrive.'],
        why:'“Provided” significa “siempre y cuando”. “Acknowledged” exige confirmación de recepción. Haber enviado el correo no prueba que lo hayan confirmado.',
        hint:'Distingue entre enviar el correo y recibir confirmación.'
      }
    },
    dock:{
      message:'Sorry, I didn’t catch that. Did you say Dock 11 or Dock 7?',
      task:'Repite tu andén con palabras y luego cifra por cifra.',
      options:['Dock eleven. One one.','Dock seven. Zero seven.','Dock eleven. One seven.'],
      why:'“I didn’t catch that” significa “no alcancé a escuchar”. “Eleven” y “one one” expresan el mismo número de dos formas distintas.',
      hint:'Las dos formas de decir el número deben coincidir.',
      advanced:{
        message:'We expect wire spools at Dock 11. Is that your load?',
        task:'Di qué traes y pide que verifiquen el andén.',
        options:['I have wiring harnesses. Could you double-check the dock for me?','I have wire spools. Could you confirm Dock 11?','I have wiring harnesses, so I’ve reassigned myself to Dock 7.'],
        why:'“Wiring harnesses” son arneses eléctricos. “Wire spools” son carretes de alambre. “Double-check” pide verificar el dato antes de dar por hecho un cambio.',
        hint:'Revisa el tipo de material antes de confirmar el andén.'
      }
    }
  },
  {
    city:'Kansas City',region:'Misuri',code:'MO',cargo:'Productos enlatados',need:3,fee:55,
    landmark:'Union Station',local:'Poco después de la medianoche del 1 de noviembre de 1914 llegó el primer tren a Union Station.',
    source:'https://unionstation.org/100-years-of-kansas-city-history/',load:'canned goods',stop:'Gate 2 · Dock 15',
    radio:{
      message:'Your Kansas City delivery is on the Missouri side. The Kansas warehouse only handles returns.',
      task:'Confirma a cuál de los dos estados llevas esta entrega.',
      options:['I’m delivering in Kansas City, Missouri.','I’m delivering in Kansas City, Kansas.','I’m taking a return to Kansas.'],
      why:'La palabra “Kansas” aparece en el nombre de la ciudad, pero la bodega de esta entrega está en Missouri (MO). “Returns” significa devoluciones.',
      hint:'Fíjate en “on the … side”, que indica de qué lado está la entrega.',
      advanced:{
        message:'Although the billing address is in Kansas, the ship-to address is in Missouri. Returns go to Kansas.',
        task:'Indica adónde van la factura y la carga de enlatados.',
        options:['The invoice goes to Kansas and the shipment goes to Missouri.','The freight goes to Kansas and the invoice goes to Missouri.','The freight and invoice both go to the returns address.'],
        why:'“Billing address” es la dirección de facturación. “Ship-to address” indica adónde va la carga. “Although” introduce un contraste entre ambos datos.',
        hint:'Relaciona “invoice” con los datos de facturación.'
      }
    },
    dock:{
      message:'Your order has 24 cases of canned goods. We’ve unloaded 18. How many are still on the trailer?',
      task:'Responde cuántas cajas quedan por bajar.',
      options:['Six cases are left.','Eighteen cases are left.','Twenty-four cases are left.'],
      why:'“Still on the trailer” pregunta por las que quedan en la caja del tráiler. “Are left” expresa lo que resta después de descargar 18 de 24.',
      hint:'Distingue las cajas que ya bajaron de las que quedan.',
      advanced:{
        message:'All 24 cases are off the trailer. Only 18 scanned so far. Are six missing?',
        task:'Aclara qué falta por verificar sin reportar un faltante.',
        options:['All 24 are unloaded. Six still need to be scanned.','Six are missing because they haven’t been scanned.','We scanned all 24, but six are still on the trailer.'],
        why:'“Off the trailer” describe la descarga física. “Scanned so far” solo indica el avance del registro. Faltar por escanear no equivale a faltar mercancía.',
        hint:'Separa la descarga física del registro en el sistema.'
      }
    }
  },
  {
    city:'Denver',region:'Colorado',code:'CO',cargo:'Bicicletas',need:5,fee:65,
    landmark:'Red Rocks Amphitheatre',local:'A las afueras de Denver, dos grandes formaciones de roca crean la acústica natural de este anfiteatro al aire libre.',
    source:'https://www.redrocksonline.com/our-story/history/',load:'bicycles',stop:'Gate D · Dock 10',
    radio:{
      message:'Your delivery window is from 1 p.m. to 3 p.m. Check in at Gate D during that window.',
      task:'Confirma una hora dentro de la ventana de entrega.',
      options:['I’ll check in at 2:15 p.m.','I’ll check in at 12:45 p.m.','I’ll check in at 3:15 p.m.'],
      why:'Una “delivery window” es un intervalo. “From” marca el inicio y “to” el final. Las 2:15 quedan entre la 1 y las 3 de la tarde.',
      hint:'Descarta la hora anterior al inicio y la posterior al cierre.',
      advanced:{
        message:'Appointment: 3 p.m. Central. Denver is one hour behind. Call half an hour before your appointment.',
        task:'Confirma la hora de la llamada y la cita en horario de Denver.',
        options:['I’ll call at 1:30 p.m. for a 2 p.m. appointment.','I’ll call at 2:30 p.m. for a 3 p.m. appointment.','I’ll call at 3:30 p.m. for a 4 p.m. appointment.'],
        why:'“One hour behind” resta una hora a la referencia del despacho. Después, “half an hour before” adelanta la llamada otros 30 minutos.',
        hint:'Convierte primero la cita a la hora local.'
      }
    },
    dock:{
      message:'There’s a delay at Dock 10. We’ll call you when we’re ready.',
      task:'Pregunta con cortesía cuánto tiempo estiman que tendrás que esperar.',
      options:['Could you tell me how long the wait will be?','Could you tell me where Dock 10 is?','Could you tell me how many bicycles you need?'],
      why:'“How long” pregunta por la duración de la espera. “Where” pide ubicación y “how many” pide cantidad. “Could you tell me…?” suaviza la pregunta.',
      hint:'Busca una expresión para preguntar por duración.',
      advanced:{
        message:'The crew might unload you in an hour. Nothing’s confirmed. What should I tell dispatch?',
        task:'Comunica el tiempo estimado sin prometerlo.',
        options:['They may be able to unload me in about an hour. It’s tentative.','They’ve guaranteed that unloading will be complete within the hour.','They confirmed they won’t unload me until tomorrow.'],
        why:'“Might” y “may” expresan posibilidad. “Tentative” recalca que el dato es provisional. “Guaranteed” convertiría una estimación en un compromiso.',
        hint:'¿Qué tan seguro está el personal de esa hora?'
      }
    }
  },
  {
    city:'Chicago',region:'Illinois',code:'IL',cargo:'Muebles de oficina',need:7,fee:75,
    landmark:'Cloud Gate',local:'La forma curva de la escultura de Anish Kapoor le ganó el apodo “The Bean”. Su superficie refleja el cielo de Chicago.',
    source:'https://www.choosechicago.com/articles/tours-and-attractions/the-bean-chicago/',load:'office furniture',stop:'Gate 6 · Dock 18',
    radio:{
      message:'Dock 18 is busy. Wait in Lot C until you get a text. Then check in at Gate 6.',
      task:'Sigues sin recibir el mensaje. Confirma dónde esperas y hasta cuándo.',
      options:['I’ll wait in Lot C until I get the text.','I’ll check in at Gate 6 and wait for the text there.','I’ll wait at Dock 18 until I get a call.'],
      why:'“Lot” significa estacionamiento o patio. “Until” señala qué termina la espera. “Then” introduce el paso que sigue al mensaje.',
      hint:'La caseta y el área de espera tienen funciones distintas.',
      advanced:{
        message:'Lot C release text sent in error. Disregard it. Wait for a separate release from Gate 6.',
        task:'Confirma qué harás después de la corrección.',
        options:['I’ll stay in Lot C until Gate 6 sends a new release.','I’ll use the original release since the text arrived first.','I’ll report to Dock 18 while I wait for another release.'],
        why:'“Disregard it” pide ignorar el mensaje anterior. Aquí “release” es una autorización y “separate” exige otra distinta.',
        hint:'Revisa si la primera autorización sigue vigente.'
      }
    },
    dock:{
      message:'What kind of office furniture are you delivering to Dock 18?',
      task:'Llevas escritorios y sillas. Contesta con una frase natural en inglés.',
      options:['I’m delivering desks and chairs.','I’m delivering desks and shelves.','I’m picking up desks and chairs.'],
      why:'“What kind of” pregunta por el tipo de artículo. “Desks” son escritorios, “chairs” son sillas y “shelves” son repisas. “Picking up” cambiaría el sentido del viaje.',
      hint:'Revisa ambos artículos y el verbo de la operación.',
      advanced:{
        message:'Desk cartons look intact. Two chair cartons have dents. Have you checked the chairs themselves?',
        task:'Solo viste el empaque. Reporta qué observaste y qué falta revisar.',
        options:['Two chair cartons are dented. I haven’t inspected the chairs yet.','Two chairs are damaged, but their cartons look fine.','I’ve checked every chair and found no damage.'],
        why:'“Cartons” se refiere a las cajas. “The chairs themselves” se refiere al contenido. “Haven’t inspected… yet” aclara qué falta por verificar.',
        hint:'Distingue el estado de las cajas del estado de su contenido.'
      }
    }
  },
  {
    city:'Memphis',region:'Tennessee',code:'TN',cargo:'Instrumentos musicales',need:8,fee:80,
    landmark:'Memphis Pyramid',local:'En la cima de esta pirámide de acero, una plataforma con piso de vidrio sirve de mirador.',
    source:'https://www.memphistravel.com/attractions-activities/bass-pro-shops-pyramid',load:'musical instruments',stop:'Gate 1 · Dock 20',
    radio:{
      message:'The guitars are for Dock 20. The drums are for Dock 22. Deliver the guitars first and the drums last.',
      task:'Confirma la secuencia de tu entrega dividida.',
      options:['Guitars at Dock 20, then drums at Dock 22.','Drums at Dock 22, then guitars at Dock 20.','Guitars at Dock 22, then drums at Dock 20.'],
      why:'“First” señala el primer paso y “last” el último. “Then” conecta los dos. Cada instrumento debe conservar su andén.',
      hint:'Comprueba tanto la secuencia como el número asociado a cada instrumento.',
      advanced:{
        message:'Drums (Dock 22) pushed back to Friday. Guitars (Dock 20) still on today. Confirm both legs.',
        task:'Confirma al despacho cuándo y dónde harás cada entrega.',
        options:['Guitars at Dock 20 today, drums at Dock 22 on Friday.','Drums at Dock 22 today, guitars at Dock 20 on Friday.','Both deliveries have been postponed until Friday.'],
        why:'“Pushed back” significa aplazado. “Still on” mantiene en pie la otra entrega. “Both legs” pide confirmar ambos tramos.',
        hint:'Identifica cuál de las dos entregas cambió de fecha.'
      }
    },
    dock:{
      message:'Who signed for the guitars at Dock 20, and when? The receipt reads “J. Lee, 4:15 p.m.”',
      task:'Informa quién recibió las guitarras y a qué hora.',
      options:['J. Lee signed for them at a quarter past four.','J. Lee signed for them at a quarter to four.','J. Lee signed for them at half past four.'],
      why:'“Signed for” significa firmar de recibido. “A quarter past four” son las 4:15. “A quarter to four” son las 3:45 y “half past four” son las 4:30.',
      hint:'“Past” cuenta minutos después de la hora y “to” los que faltan.',
      advanced:{
        message:'J. Lee signed for guitars at 4:15 p.m. Drums due Friday. Can we close the entire order?',
        task:'Aclara qué parte del pedido ya se entregó.',
        options:['Only the guitars have been signed for. The drums are still pending.','The whole order was signed for at 4:15, including the drums.','Neither shipment has been received. Both are due on Friday.'],
        why:'“Have been signed for” confirma la recepción. “Still pending” identifica lo pendiente. “Entire order” abarcaría ambas entregas y aún falta una.',
        hint:'Distingue la firma de recibido de una cita futura.'
      }
    }
  }
];

export {careerCities};
