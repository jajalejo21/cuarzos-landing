import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './App.css'

function App() {
  const crystals = [
    {
      id: 'amatista',
      nombre: 'Amatista',
      color: '#7c3aed',
      colorSuave: 'rgba(124, 58, 237, 0.35)',
      frase: 'La amatista calma la mente y abre la intuición.',
      descripcion:
        'Conocida como la piedra de la espiritualidad y la protección, la amatista ayuda a relajar la mente, liberar el estrés y conectar con tu intuición más profunda.',
      chakra: 'Tercer ojo y corona',
      propiedades: ['Calma mental', 'Intuición', 'Protección energética'],
      beneficios: ['Descanso profundo', 'Claridad emocional', 'Enfoque sereno'],
      usos: [
        'En tu mesa de noche para un ambiente de calma.',
        'En meditación para sostener la atención.',
        'En tu espacio de trabajo para claridad sin tensión.',
      ],
      afirmacion: 'Respiro, suelto y escucho mi intuición.',
      detalles: [
        {
          titulo: 'Ritual de cierre de día',
          descripcion:
            'Toma la amatista entre tus manos unos minutos antes de dormir. Respira profundo y repite mentalmente aquello que quieres soltar del día, imaginando cómo la piedra lo absorbe y lo entrega de vuelta a la tierra.',
          puntos: [
            'Ideal después de jornadas mentales muy exigentes.',
            'Puedes acompañarlo con una breve escritura de descarga.',
            'Si te cuesta conciliar el sueño, úsala varios días seguidos.',
          ],
        },
        {
          titulo: 'Amatista en el espacio de trabajo',
          descripcion:
            'Colócala cerca de tu computadora o cuadernos para crear un pequeño “campo” de foco sereno. No elimina el estrés, pero te recuerda hacer pausas y respirar.',
          puntos: [
            'Programa micro-pausas de 3 minutos mirando o sosteniendo el cuarzo.',
            'Úsala como señal física de “hasta aquí por hoy”.',
          ],
        },
        {
          titulo: 'Preguntas que puedes hacerle',
          descripcion:
            'Usa la amatista como ancla mientras te haces preguntas que te devuelvan a ti.',
          puntos: [
            '¿Qué necesito escuchar hoy que he estado ignorando?',
            '¿Qué pensamiento puedo soltar para descansar mejor?',
            'Si mi intuición hablara en voz alta, ¿qué me diría ahora?',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-rosa',
      nombre: 'Cuarzo rosa',
      color: '#fb7185',
      colorSuave: 'rgba(251, 113, 133, 0.35)',
      frase: 'El cuarzo rosa recuerda que el amor empieza por ti.',
      descripcion:
        'Es la piedra del amor propio, la compasión y la dulzura emocional. Acompaña procesos de sanación del corazón y nos invita a tratarnos con más ternura.',
      chakra: 'Corazón',
      propiedades: ['Amor propio', 'Compasión', 'Armonía emocional'],
      beneficios: ['Suaviza la autoexigencia', 'Abre el corazón', 'Aporta calma'],
      usos: [
        'Cerca del pecho o en tu altar personal.',
        'En espacios de descanso para un ambiente amable.',
        'Como recordatorio visual de límites sanos.',
      ],
      afirmacion: 'Me trato con ternura y me permito recibir amor.',
      detalles: [
        {
          titulo: 'Altar del corazón',
          descripcion:
            'Crea un pequeño rincón con tu cuarzo rosa, una vela suave y algo que represente el amor propio (una foto, una carta que te escribas, un dibujo).',
          puntos: [
            'Enciende la vela solo cuando quieras recordarte que vuelves a ti.',
            'Puedes dejar allí notas con cosas que agradeces de ti mismo.',
          ],
        },
        {
          titulo: 'Acompañando procesos emocionales',
          descripcion:
            'El cuarzo rosa no “quita” el dolor, pero puede acompañar duelos y cierres afectivos como un símbolo de sostén.',
          puntos: [
            'Llévalo en el bolsillo en días emocionalmente intensos.',
            'Cuando lo mires, recuerda: no tienes que atravesar todo en un solo día.',
          ],
        },
        {
          titulo: 'Ejercicio frente al espejo',
          descripcion:
            'Sostén el cuarzo mientras te miras al espejo y prueba decirte en voz baja algo amable, aunque sea incómodo al principio.',
          puntos: [
            'No necesitas frases perfectas; basta con honestidad y suavidad.',
            'Puedes empezar con: “estoy haciendo lo mejor que puedo con lo que tengo”.',
          ],
        },
      ],
    },
    {
      id: 'citrino',
      nombre: 'Citrino',
      color: '#facc15',
      colorSuave: 'rgba(250, 204, 21, 0.35)',
      frase: 'El citrino enciende tu abundancia y creatividad.',
      descripcion:
        'Conocido como el imán de la prosperidad, el citrino impulsa la alegría, la confianza en ti mismo y la energía creativa para materializar tus ideas.',
      chakra: 'Plexo solar',
      propiedades: ['Confianza', 'Creatividad', 'Abundancia'],
      beneficios: ['Motivación', 'Optimismo', 'Energía para accionar'],
      usos: [
        'En tu escritorio para enfoque creativo.',
        'Antes de una reunión para claridad y determinación.',
        'En tu bolso como “chispazo” de ánimo.',
      ],
      afirmacion: 'Confío en mi valor y avanzo con alegría.',
      detalles: [
        {
          titulo: 'Mapeo de proyectos',
          descripcion:
            'Usa el citrino cuando vayas a ordenar ideas: proyectos, metas económicas, decisiones importantes. Tenlo cerca mientras escribes o dibujas tu mapa.',
          puntos: [
            'Pregúntate: ¿qué opción se siente más viva en mi cuerpo?',
            'Diferencia entre lo que quieres y lo que sientes que “deberías” hacer.',
          ],
        },
        {
          titulo: 'Ancla de abundancia cotidiana',
          descripcion:
            'Más que “atraer dinero”, el citrino puede recordarte todo lo que ya hay.',
          puntos: [
            'Cada vez que lo veas, nombra en voz baja 3 cosas que ya valoras en tu vida.',
            'Observa cómo cambia tu sensación de carencia cuando haces esto de forma constante.',
          ],
        },
        {
          titulo: 'Antes de un paso valiente',
          descripcion:
            'Toma el citrino antes de enviar un mensaje importante, proponer algo nuevo o mostrar tu trabajo.',
          puntos: [
            'Respira profundo tres veces con la piedra en la mano.',
            'Recuerda que el rechazo no define tu valor.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-transparente',
      nombre: 'Cuarzo transparente',
      color: '#38bdf8',
      colorSuave: 'rgba(56, 189, 248, 0.35)',
      frase: 'El cuarzo claro amplifica tu intención y tu luz.',
      descripcion:
        'Es un poderoso amplificador de energía. Potencia cualquier intención que le confíes y ayuda a limpiar y ordenar tu campo energético.',
      chakra: 'Todos (armonización)',
      propiedades: ['Amplificación', 'Limpieza', 'Enfoque de intención'],
      beneficios: ['Claridad', 'Orden mental', 'Energía estable'],
      usos: [
        'En el centro del espacio para “limpiar” el ambiente.',
        'Combinado con otros cuarzos para potenciar su intención.',
        'Como ancla diaria: toma 10 segundos y define tu intención.',
      ],
      afirmacion: 'Mi intención es clara; mi energía se alinea.',
      detalles: [
        {
          titulo: 'Piedra central del altar',
          descripcion:
            'Coloca el cuarzo transparente en el centro de tu altar o espacio especial, y alrededor los objetos que representen tus distintas áreas de vida.',
          puntos: [
            'Haz que cada objeto represente una intención (trabajo, vínculos, descanso…).',
            'Revísalo una vez al mes para actualizar lo que ya no resuena.',
          ],
        },
        {
          titulo: 'Potenciando otros cuarzos',
          descripcion:
            'Si tienes más cristales, colócalos juntos con el cuarzo transparente durante la noche para “reiniciar” y ordenar su energía simbólica.',
          puntos: [
            'No hay una forma perfecta; confía en tu intuición.',
            'Puedes acompañar con una visualización de luz que los recorre.',
          ],
        },
        {
          titulo: 'Intención de la semana',
          descripcion:
            'Elige una sola frase sencilla para tu semana y “guárdala” en el cuarzo.',
          puntos: [
            'Por ejemplo: “esta semana elijo descansar” o “esta semana elijo pedir ayuda”.',
            'Cada vez que veas el cuarzo, recuerda esa frase sin presionarte.',
          ],
        },
      ],
    },
    {
      id: 'obsidiana',
      nombre: 'Obsidiana negra',
      color: '#0f172a',
      colorSuave: 'rgba(15, 23, 42, 0.55)',
      frase: 'La obsidiana te muestra la verdad que necesitas ver.',
      descripcion:
        'Piedra volcánica de profunda protección y honestidad interna. Acompaña procesos de sombra, cortes energéticos y limpieza de patrones que ya no te sirven.',
      chakra: 'Raíz',
      propiedades: ['Protección profunda', 'Anclaje', 'Trabajo de sombra'],
      beneficios: ['Límites claros', 'Sensación de seguridad', 'Coraje interno'],
      usos: [
        'En rituales de corte o cierre de ciclos.',
        'Cerca de la puerta de entrada como guardián energético.',
        'En procesos terapéuticos para sostener verdades incómodas.',
      ],
      afirmacion: 'Estoy a salvo mientras suelto lo que ya no necesito.',
      detalles: [
        {
          titulo: 'Límites energéticos',
          descripcion:
            'Ten una pieza de obsidiana cerca de la entrada de casa o en tu escritorio como recordatorio de tus límites sanos.',
          puntos: [
            'Cuando sientas que algo te sobrepasa, mírala y pregúntate: ¿qué límite puedo poner hoy?',
            'Úsala como símbolo de tu derecho a decir “no”.',
          ],
        },
        {
          titulo: 'Diario de sombra',
          descripcion:
            'La obsidiana puede acompañar momentos de escritura honesta sobre partes de ti que sueles esconder.',
          puntos: [
            'No es necesario compartir lo que escribes con nadie.',
            'La intención no es juzgarte, sino verte con más verdad y compasión.',
          ],
        },
        {
          titulo: 'Ritual de corte',
          descripcion:
            'Visualiza un hilo que te conecta con aquello que quieres soltar (situación, vínculo, hábito) y corta simbólicamente ese hilo con la ayuda de la obsidiana.',
          puntos: [
            'Este ritual no reemplaza decisiones concretas, pero puede acompañarlas.',
            'Repite varias veces si el proceso es profundo.',
          ],
        },
      ],
    },
    {
      id: 'lapislazuli',
      nombre: 'Lapislázuli',
      color: '#1d4ed8',
      colorSuave: 'rgba(37, 99, 235, 0.45)',
      frase: 'El lapislázuli da voz a tu verdad.',
      descripcion:
        'Piedra de sabiduría antigua, comunicación honesta y conexión con la propia voz. Favorece conversaciones claras y expresión auténtica.',
      chakra: 'Garganta y tercer ojo',
      propiedades: ['Comunicación', 'Sabiduría', 'Autenticidad'],
      beneficios: [
        'Hablar con seguridad',
        'Escuchar tu propia voz interna',
        'Dialogar sin perderte a ti',
      ],
      usos: [
        'En la mesa de trabajo para expresar ideas con claridad.',
        'Llevándolo cerca de la garganta en conversaciones importantes.',
        'En diarios o sesiones de escritura para desbloquear la voz.',
      ],
      afirmacion: 'Honro mi voz y me expreso con verdad y respeto.',
      detalles: [
        {
          titulo: 'Preparar una conversación difícil',
          descripcion:
            'Usa el lapislázuli antes de una charla honesta. Tenlo en la mano mientras escribes lo que quieres decir, sin filtros, solo para ti.',
          puntos: [
            'Luego resume tu mensaje en pocas frases claras y amables.',
            'Recuerda escuchar también: comunicación es ida y vuelta.',
          ],
        },
        {
          titulo: 'Creatividad y palabra',
          descripcion:
            'Si escribes, creas contenido o das clases, este cuarzo puede ser un aliado para mantener tu voz auténtica.',
          puntos: [
            'Déjalo sobre el teclado o el cuaderno antes de empezar.',
            'Pregúntate: “¿qué quiero decir de verdad, aunque sea imperfecto?”.',
          ],
        },
        {
          titulo: 'Escuchar tu sabiduría interna',
          descripcion:
            'Más allá de hablar, el lapislázuli también invita a escuchar mejor tu propia voz.',
          puntos: [
            'Hazte una pregunta importante y permanece en silencio unos minutos.',
            'Confía en las respuestas que aparezcan en forma de sensaciones, imágenes o ideas.',
          ],
        },
      ],
    },
    {
      id: 'aventurina',
      nombre: 'Aventurina verde',
      color: '#16a34a',
      colorSuave: 'rgba(22, 163, 74, 0.4)',
      frase: 'La aventurina abre caminos y suaviza los inicios.',
      descripcion:
        'Considerada la piedra de las oportunidades. Acompaña nuevos proyectos, cambios de rumbo y decisiones en las que necesitas confiar en la vida.',
      chakra: 'Corazón y plexo solar',
      propiedades: ['Oportunidad', 'Confianza en la vida', 'Expansión'],
      beneficios: ['Soltar el miedo al cambio', 'Optimismo suave', 'Fluidez'],
      usos: [
        'Al iniciar un proyecto o mudanza.',
        'En tu cartera o agenda como símbolo de expansión.',
        'En visualizaciones de futuros posibles con calma.',
      ],
      afirmacion: 'Confío en que la vida me abre caminos alineados conmigo.',
      detalles: [
        {
          titulo: 'Cuadernos de nuevos comienzos',
          descripcion:
            'Acompaña inicios (nuevos trabajos, mudanzas, estudios) con la aventurina al lado de un cuaderno donde registres pequeños avances.',
          puntos: [
            'Enfócate en lo que sí está funcionando, aunque sea mínimo.',
            'Vuelve a leerlo cuando sientas que “nada avanza”.',
          ],
        },
        {
          titulo: 'Caminar con confianza',
          descripcion:
            'Lleva la aventurina en el bolsillo cuando explores lugares nuevos o tomes decisiones poco conocidas.',
          puntos: [
            'Cada vez que la toques, recuerda una situación pasada donde sí encontraste tu camino.',
          ],
        },
        {
          titulo: 'Visualización de caminos abiertos',
          descripcion:
            'Con la piedra en la mano, imagina puertas que se van abriendo poco a poco, sin prisa, a tu ritmo.',
          puntos: [
            'No necesitas ver el final; basta con imaginar el siguiente paso.',
          ],
        },
      ],
    },
    {
      id: 'turmalina-negra',
      nombre: 'Turmalina negra',
      color: '#020617',
      colorSuave: 'rgba(2, 6, 23, 0.6)',
      frase: 'La turmalina negra drena y transforma la densidad.',
      descripcion:
        'Es una de las piedras más usadas para protección energética y descarga. Se asocia con la capacidad de filtrar y transformar la energía pesada del entorno.',
      chakra: 'Raíz',
      propiedades: ['Protección', 'Descarga', 'Enraizamiento'],
      beneficios: ['Menos saturación energética', 'Sensación de peso que se aligera', 'Mayor presencia en el cuerpo'],
      usos: [
        'Junto a enchufes, routers o aparatos electrónicos como símbolo de filtro.',
        'Cerca de la puerta de entrada para marcar un “umbral” energético.',
        'En tus manos después de un día intenso para imaginar que sueltas el peso.',
      ],
      afirmacion: 'Estoy presente en mi cuerpo y suelto lo que no me pertenece.',
      detalles: [
        {
          titulo: 'Ritual de descarga al llegar a casa',
          descripcion:
            'Al entrar, coloca las manos sobre la turmalina unos segundos e imagina que el peso del día baja por tus brazos hasta la piedra y luego a la tierra.',
          puntos: [
            'Respira hondo al menos tres veces mientras lo haces.',
            'Puedes acompañarlo con la frase: “lo que no es mío, se suelta aquí”.',
          ],
        },
        {
          titulo: 'Turmalina en el espacio de trabajo',
          descripcion:
            'Si trabajas con muchas personas o información, puede ayudarte a marcar el límite entre tu vida y el trabajo.',
          puntos: [
            'Al terminar la jornada, toca la turmalina y visualiza cómo “cierras” el día.',
            'Evita manejarla compulsivamente cuando estés muy nervioso; mejor úsala para pausar.',
          ],
        },
      ],
    },
    {
      id: 'selenita',
      nombre: 'Selenita',
      color: '#e5e7eb',
      colorSuave: 'rgba(229, 231, 235, 0.6)',
      frase: 'La selenita limpia, ordena y trae claridad suave.',
      descripcion:
        'Es una piedra asociada a la claridad mental, la limpieza energética y la conexión con planos más sutiles. Se usa mucho para “peinar” el campo energético.',
      chakra: 'Corona',
      propiedades: ['Limpieza', 'Claridad', 'Conexión espiritual suave'],
      beneficios: ['Sensación de frescura interna', 'Orden mental', 'Espacios más ligeros'],
      usos: [
        'Pasándola suavemente desde la cabeza hacia los pies como si “peinaras” tu energía.',
        'En barras o torres cerca de la cama o espacios de meditación.',
        'Junto a otros cuarzos como símbolo de limpieza continua.',
      ],
      afirmacion: 'Mi mente se aclara y mi energía se ordena con suavidad.',
      detalles: [
        {
          titulo: 'Peinar el campo energético',
          descripcion:
            'Con la selenita en la mano, recorre el contorno de tu cuerpo sin tocarlo, desde la cabeza hacia los pies, como si estuvieras peinando tu energía.',
          puntos: [
            'Hazlo especialmente después de lugares muy concurridos.',
            'Imagina que el exceso de ruido se disuelve con cada pasada.',
          ],
        },
        {
          titulo: 'Rincón de claridad',
          descripcion:
            'Crea un pequeño espacio con selenita, papel y bolígrafo para pensar con más calma tus decisiones.',
          puntos: [
            'Escribe lo que te preocupa y luego lo que sí tienes claro.',
            'La idea no es resolver todo, sino hacer espacio para ver mejor.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-ahumado',
      nombre: 'Cuarzo ahumado',
      color: '#4b5563',
      colorSuave: 'rgba(75, 85, 99, 0.55)',
      frase: 'El cuarzo ahumado ayuda a bajar de la mente al cuerpo.',
      descripcion:
        'Se asocia con la capacidad de transformar preocupación en presencia. Es un aliado para quienes viven muy “en la cabeza” y necesitan recordar el cuerpo.',
      chakra: 'Raíz y plexo solar',
      propiedades: ['Transmutación', 'Enraizamiento', 'Serenidad'],
      beneficios: [
        'Disminuir la rumiación mental',
        'Sentirte más presente en tu cuerpo',
        'Aterrizar ideas en acciones concretas',
      ],
      usos: [
        'En meditaciones centradas en la respiración y el cuerpo.',
        'Sobre el vientre o piernas al recostarte para relajar.',
        'En tu escritorio cuando sientas que todo es “demasiado”.',
      ],
      afirmacion: 'Vuelvo a mi cuerpo y a lo que sí está aquí y ahora.',
      detalles: [
        {
          titulo: 'Respiración con peso',
          descripcion:
            'Coloca el cuarzo ahumado sobre tu abdomen mientras respiras profundo, sintiendo el peso de la piedra acompañar el movimiento.',
          puntos: [
            'Siente cómo el aire entra y sale sin forzarlo.',
            'Imagina que cada exhalación saca un poco de tensión de tu mente.',
          ],
        },
        {
          titulo: 'Transformar preocupación en plan',
          descripcion:
            'Cuando te encuentres en bucles mentales, toma el cuarzo ahumado y escribe solo el siguiente paso posible, no todo el plan completo.',
          puntos: [
            'Pregúntate: “¿qué micro-acción puedo hacer hoy que alivie este tema?”.',
            'Deja que la piedra simbolice el paso de la idea a la acción.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-verde',
      nombre: 'Cuarzo verde',
      color: '#22c55e',
      colorSuave: 'rgba(34, 197, 94, 0.5)',
      frase: 'El cuarzo verde acompaña procesos de sanación lenta y constante.',
      descripcion:
        'Relacionado con la energía del corazón y la sanación profunda, invita a confiar en los procesos que toman tiempo y no tienen resultados inmediatos.',
      chakra: 'Corazón',
      propiedades: ['Sanación', 'Equilibrio', 'Renovación'],
      beneficios: [
        'Sentir que puedes ir a tu ritmo',
        'Acompañar procesos físicos o emocionales largos',
        'Recordar que sanar no es lineal',
      ],
      usos: [
        'En espacios de descanso o recuperación.',
        'Cerca de plantas, como símbolo de crecimiento lento y constante.',
        'En rituales de gratitud por los pequeños avances.',
      ],
      afirmacion: 'Honro mi ritmo y confío en que estoy sanando a mi manera.',
      detalles: [
        {
          titulo: 'Registro de pequeños avances',
          descripcion:
            'Usa el cuarzo verde mientras anotas, una vez al día, algo mínimo que haya mejorado o se haya vuelto más llevadero.',
          puntos: [
            'No tienen que ser grandes cambios; puede ser “hoy me permití descansar 10 minutos más”.',
            'Vuelve a leerlo cuando sientas que “no avanzas nada”.',
          ],
        },
        {
          titulo: 'Círculo de plantas',
          descripcion:
            'Coloca el cuarzo entre tus plantas favoritas como recordatorio visible de que todo proceso vivo toma tiempo.',
          puntos: [
            'Cada vez que las riegues, recuerda que tú también necesitas agua, luz y descanso.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-azul',
      nombre: 'Cuarzo azul',
      color: '#3b82f6',
      colorSuave: 'rgba(59, 130, 246, 0.45)',
      frase: 'El cuarzo azul calma la voz interna y externa.',
      descripcion:
        'Se vincula a la comunicación serena, la expresión sin prisa y la capacidad de escuchar con más presencia.',
      chakra: 'Garganta',
      propiedades: ['Comunicación suave', 'Escucha', 'Paz interior'],
      beneficios: [
        'Bajar la velocidad al hablar',
        'Escuchar más antes de responder',
        'Expresar límites sin gritos ni explosiones',
      ],
      usos: [
        'Cerca del lugar donde tomas llamadas o videollamadas.',
        'En prácticas de journaling donde escribes lo que no te atreves a decir aún.',
        'En espacios donde suelen darse discusiones intensas.',
      ],
      afirmacion: 'Mi voz importa, y puedo expresarla con calma y claridad.',
      detalles: [
        {
          titulo: 'Pausa antes de responder',
          descripcion:
            'Ten el cuarzo azul cerca cuando chatees o respondas mensajes importantes y úsalo como recordatorio físico de hacer una pausa.',
          puntos: [
            'Respira una vez profunda antes de contestar.',
            'Pregúntate: “¿qué quiero decir realmente?” antes de escribir.',
          ],
        },
        {
          titulo: 'Escucha activa',
          descripcion:
            'Sostén el cuarzo mientras escuchas a otra persona hablar, recordando que tu rol ahora es más escuchar que responder.',
          puntos: [
            'Observa qué cambia cuando escuchas sin preparar la respuesta en tu mente.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-rutilado',
      nombre: 'Cuarzo rutilado',
      color: '#eab308',
      colorSuave: 'rgba(234, 179, 8, 0.55)',
      frase: 'El cuarzo rutilado ilumina patrones y caminos posibles.',
      descripcion:
        'Con sus hilos dorados internos, se asocia a la claridad sobre patrones repetidos y la inspiración para encontrar salidas creativas.',
      chakra: 'Corona y plexo solar',
      propiedades: ['Claridad', 'Visión', 'Impulso creativo'],
      beneficios: [
        'Detectar ciclos que se repiten',
        'Ver opciones donde antes solo veías bloqueo',
        'Conectar intuición e impulso de acción',
      ],
      usos: [
        'En sesiones de planificación creativa o brainstorming.',
        'Cuando revisas tu historia para entender qué se repite.',
        'Junto a cartas oráculo o herramientas de autoindagación.',
      ],
      afirmacion: 'Puedo ver mis patrones con honestidad y elegir algo distinto.',
      detalles: [
        {
          titulo: 'Mapear patrones',
          descripcion:
            'Con el cuarzo rutilado al lado, dibuja una línea de tiempo con momentos donde sentiste que se repetía la misma historia.',
          puntos: [
            'No se trata de culparte, sino de observar.',
            'Busca pequeños lugares donde sí tomaste decisiones diferentes.',
          ],
        },
        {
          titulo: 'Sesiones de inspiración',
          descripcion:
            'Tenlo cerca cuando busques ideas nuevas para proyectos o cambios de rumbo.',
          puntos: [
            'Anota cualquier idea, aunque parezca loca o pequeña.',
            'Luego elige solo una para explorarla un poco más.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-lechoso',
      nombre: 'Cuarzo lechoso',
      color: '#e5e7eb',
      colorSuave: 'rgba(209, 213, 219, 0.6)',
      frase: 'El cuarzo lechoso envuelve y suaviza procesos duros.',
      descripcion:
        'Su aspecto suave y nublado se asocia con la contención, la ternura y el permiso de no verlo todo claro todavía.',
      chakra: 'Corazón y corona',
      propiedades: ['Contención', 'Suavidad', 'Aceptación'],
      beneficios: [
        'Sentir que no tienes que tener todas las respuestas',
        'Sostenerte en momentos confusos',
        'Recordar que la niebla también es parte del camino',
      ],
      usos: [
        'En la mesa de noche en épocas de cambios grandes.',
        'Como compañía en sesiones de terapia o autoindagación.',
        'En días donde solo puedas hacer lo mínimo.',
      ],
      afirmacion: 'Aunque no vea todo claro, merezco descanso y cuidado ahora.',
      detalles: [
        {
          titulo: 'Permiso para no saber',
          descripcion:
            'Toma el cuarzo lechoso cuando sientas presión por “decidir ya” y recuérdate que también es válido tomarte tiempo.',
          puntos: [
            'Escribe una lista de cosas que NO tienes que resolver hoy.',
          ],
        },
        {
          titulo: 'Ritual de mínima energía',
          descripcion:
            'En días pesados, decide una sola cosa pequeña que sí puedas hacer, y deja que la piedra te recuerde que eso es suficiente por hoy.',
          puntos: [
            'Puede ser algo tan simple como ducharte, abrir la ventana o escribir una frase.',
          ],
        },
      ],
    },
    {
      id: 'jaspe-rojo',
      nombre: 'Jaspe rojo',
      color: '#b91c1c',
      colorSuave: 'rgba(185, 28, 28, 0.55)',
      frase: 'El jaspe rojo enciende la fuerza tranquila para avanzar.',
      descripcion:
        'Es una piedra terrenal asociada a la vitalidad, la constancia y el coraje sereno para sostener procesos largos sin quemarte.',
      chakra: 'Raíz',
      propiedades: ['Fuerza', 'Constancia', 'Coraje sereno'],
      beneficios: [
        'Aumentar la sensación de “sí puedo con esto”',
        'Dar pasos pequeños pero firmes',
        'Recordar que tu cuerpo es tu base',
      ],
      usos: [
        'En tu bolsillo en días con muchas tareas por hacer.',
        'Cerca de tus zapatillas o zapatos para recordar “un paso a la vez”.',
        'En prácticas físicas suaves como yoga o estiramientos.',
      ],
      afirmacion: 'Tengo fuerza suficiente para dar el siguiente paso.',
      detalles: [
        {
          titulo: 'Ritmo sostenible',
          descripcion:
            'Usa el jaspe rojo cuando tiendas a exigirle demasiado a tu cuerpo; es un recordatorio de que ir más lento también es avanzar.',
          puntos: [
            'Planifica descansos entre tareas, no solo tareas.',
            'Celebra terminar algo sin haberte vaciado por completo.',
          ],
        },
        {
          titulo: 'Ancla de movimiento',
          descripcion:
            'Colócalo junto a tu ropa de ejercicio o tus zapatillas para recordar el movimiento como cuidado, no castigo.',
          puntos: [
            'El objetivo no es “compensar”, sino habitar tu cuerpo con más cariño.',
          ],
        },
      ],
    },
    {
      id: 'ojo-de-tigre',
      nombre: 'Ojo de tigre',
      color: '#92400e',
      colorSuave: 'rgba(146, 64, 14, 0.6)',
      frase: 'El ojo de tigre enfoca tu mirada y tu determinación.',
      descripcion:
        'Piedra asociada a la confianza en uno mismo, la valentía y la capacidad de sostener decisiones incluso cuando hay miedo.',
      chakra: 'Plexo solar',
      propiedades: ['Confianza', 'Protección', 'Determinación'],
      beneficios: [
        'Tomar decisiones con más firmeza',
        'Salir de la parálisis por análisis',
        'Sostener límites con respeto',
      ],
      usos: [
        'Antes de entrevistas, presentaciones o exámenes.',
        'En el coche o bolso como talismán de foco y seguridad.',
        'En rituales para recordar tus logros pasados.',
      ],
      afirmacion: 'Confío en mi criterio y en mi capacidad de actuar.',
      detalles: [
        {
          titulo: 'Inventario de valentía',
          descripcion:
            'Con el ojo de tigre en la mano, haz una lista de momentos donde actuaste con valentía, aunque fuese en cosas pequeñas.',
          puntos: [
            'Ver tu propio historial de coraje fortalece el presente.',
          ],
        },
        {
          titulo: 'Preparar una decisión',
          descripcion:
            'Escribe dos o tres opciones sobre un tema importante y sostén el cuarzo mientras imaginas cada escenario.',
          puntos: [
            'Observa en cuál opción sientes más expansión, no solo menos miedo.',
          ],
        },
      ],
    },
    {
      id: 'amatista-chevron',
      nombre: 'Amatista chevron',
      color: '#7e22ce',
      colorSuave: 'rgba(126, 34, 206, 0.6)',
      frase: 'La amatista chevron combina intuición y estructura.',
      descripcion:
        'Es una variedad de amatista con bandas blancas que simboliza el equilibrio entre la intuición y el orden mental.',
      chakra: 'Tercer ojo',
      propiedades: ['Claridad intuitiva', 'Orden interno', 'Protección suave'],
      beneficios: [
        'Ver con más claridad sin perderte en los detalles',
        'Confiar en tu intuición y también en tu criterio',
        'Bajar ideas “de arriba” a planes concretos',
      ],
      usos: [
        'En sesiones de tarot u oráculo.',
        'Al planear proyectos creativos o espirituales.',
        'En diarios donde mezcles intuición con organización.',
      ],
      afirmacion: 'Mi intuición y mi mente pueden colaborar.',
      detalles: [
        {
          titulo: 'De intuición a agenda',
          descripcion:
            'Después de una meditación o tirada de cartas, usa la amatista chevron para aterrizar en papel una acción concreta derivada de lo que sentiste.',
          puntos: [
            'Incluso una acción pequeña ya es honrar tu intuición.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-arcoiris',
      nombre: 'Cuarzo arcoíris',
      color: '#f97316',
      colorSuave: 'rgba(249, 115, 22, 0.5)',
      frase: 'El cuarzo arcoíris celebra la alegría que ya existe.',
      descripcion:
        'Con destellos iridiscentes internos, se asocia a la alegría, la esperanza y los pequeños momentos luminosos en medio de procesos complejos.',
      chakra: 'Todos (frecuencia elevada de alegría)',
      propiedades: ['Alegría', 'Esperanza', 'Gratitud'],
      beneficios: [
        'Recordar que también hay belleza en el presente',
        'Dar espacio a la risa incluso en días raros',
        'Practicar la gratitud sin negar las dificultades',
      ],
      usos: [
        'En rincones donde recibas luz natural para ver los destellos.',
        'En rituales de gratitud o celebración.',
        'Cerca de objetos que te recuerden momentos felices.',
      ],
      afirmacion: 'Me permito encontrar destellos de belleza incluso ahora.',
      detalles: [
        {
          titulo: 'Ritual de gratitud honesta',
          descripcion:
            'Con el cuarzo arcoíris, nombra cosas por las que agradeces sin forzar el optimismo.',
          puntos: [
            'Pueden ser cosas muy pequeñas: un mensaje, una comida, una canción.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-druzy',
      nombre: 'Cuarzo druzy',
      color: '#faccf5',
      colorSuave: 'rgba(244, 114, 182, 0.45)',
      frase: 'El cuarzo druzy recuerda que la magia está en los detalles.',
      descripcion:
        'Con su superficie llena de pequeños cristales, se asocia a la sutileza, los matices y la belleza de lo micro.',
      chakra: 'Corazón y corona',
      propiedades: ['Sutileza', 'Magia cotidiana', 'Sensibilidad'],
      beneficios: [
        'Apreciar los matices de tu día',
        'Afinar tu sensibilidad sin saturarte',
        'Disfrutar de los pequeños rituales cotidianos',
      ],
      usos: [
        'En tu escritorio creativo o tocador.',
        'Como pieza central en rincones que quieras embellecer.',
        'En rituales de autocuidado como skincare, té, lectura.',
      ],
      afirmacion: 'Hay belleza en lo pequeño que hago por mí cada día.',
      detalles: [
        {
          titulo: 'Ritual de belleza cotidiana',
          descripcion:
            'Coloca el druzy donde hagas tus rituales diarios (café, skincare, lectura) y míralo un segundo como recordatorio de que ese momento es valioso.',
          puntos: [
            'No subestimes el poder de 5 minutos hechos con presencia.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-titanio',
      nombre: 'Cuarzo titanio',
      color: '#a855f7',
      colorSuave: 'rgba(168, 85, 247, 0.6)',
      frase: 'El cuarzo titanio despierta la parte más expresiva y única de ti.',
      descripcion:
        'Con su recubrimiento metálico iridiscente, se asocia con la autoexpresión poderosa, la autenticidad radical y el permiso de ser “mucho”.',
      chakra: 'Garganta y plexo solar',
      propiedades: ['Autoexpresión', 'Poder personal', 'Originalidad'],
      beneficios: [
        'Animarte a mostrar tu rareza',
        'Salir de moldes que ya no te representan',
        'Encarnar versiones más auténticas de ti',
      ],
      usos: [
        'En tu espacio creativo, estudio o taller.',
        'Antes de compartir proyectos personales al público.',
        'Como recordatorio de que puedes experimentar con tu estilo.',
      ],
      afirmacion: 'Mi autenticidad también es una forma de belleza.',
      detalles: [
        {
          titulo: 'Moodboard de tu versión auténtica',
          descripcion:
            'Con el cuarzo titanio cerca, crea un collage físico o digital con imágenes, colores y palabras que representen una versión más libre de ti.',
          puntos: [
            'No tiene que ser “realista”; puede ser solo una exploración.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-citrino-natural',
      nombre: 'Citrino natural',
      color: '#fbbf24',
      colorSuave: 'rgba(251, 191, 36, 0.5)',
      frase: 'El citrino natural honra la abundancia simple y sostenible.',
      descripcion:
        'Variante de citrino asociada a una abundancia menos ruidosa: estabilidad, suficiencia y disfrute tranquilo de lo que ya hay.',
      chakra: 'Plexo solar',
      propiedades: ['Abundancia estable', 'Autoestima', 'Confianza suave'],
      beneficios: [
        'Cambiar la idea de abundancia por suficiencia nutritiva',
        'Valorar tus recursos actuales',
        'Tomar decisiones financieras más conscientes',
      ],
      usos: [
        'Cerca de donde administras tu dinero.',
        'En rituales de revisión de gastos e ingresos con calma.',
        'Como recordatorio de celebrar logros financieros pequeños.',
      ],
      afirmacion: 'Lo que tengo y lo que soy ya es una base suficiente.',
      detalles: [
        {
          titulo: 'Chequeo financiero con cariño',
          descripcion:
            'Con el citrino natural al lado, revisa tus números sin juicio, solo para mirar con honestidad.',
          puntos: [
            'Observa qué ya estás haciendo bien antes de pensar qué cambiar.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-rosa-lavanda',
      nombre: 'Cuarzo rosa lavanda',
      color: '#fb7185',
      colorSuave: 'rgba(236, 72, 153, 0.5)',
      frase: 'El cuarzo rosa lavanda mezcla amor propio con calma profunda.',
      descripcion:
        'Variante más suave del cuarzo rosa que combina la energía del amor propio con una vibración calmante muy sutil.',
      chakra: 'Corazón y corona',
      propiedades: ['Amor propio', 'Calma', 'Compasión profunda'],
      beneficios: [
        'Cultivar ternura hacia partes de ti que suelen juzgarse',
        'Relajar la autoexigencia espiritual',
        'Suavizar procesos de perdón (a otros y a ti)',
      ],
      usos: [
        'Durante meditaciones de compasión hacia ti mismo.',
        'En tu mesa de noche como recordatorio de descanso merecido.',
        'En diarios donde escribas cosas amables hacia ti.',
      ],
      afirmacion: 'Merezco mi propia ternura incluso cuando estoy aprendiendo.',
      detalles: [
        {
          titulo: 'Carta de perdón hacia ti',
          descripcion:
            'Con el cuarzo rosa lavanda en la mano, escribe una carta de perdón hacia una versión pasada de ti que hizo lo mejor que pudo.',
          puntos: [
            'No necesitas compartirla con nadie; es solo para ti.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-limon',
      nombre: 'Cuarzo limón',
      color: '#facc15',
      colorSuave: 'rgba(250, 204, 21, 0.55)',
      frase: 'El cuarzo limón refresca la mente y aligera las preocupaciones.',
      descripcion:
        'Variedad de tono más cítrico asociada a la claridad mental, la frescura y el humor ligero incluso en días demandantes.',
      chakra: 'Plexo solar',
      propiedades: ['Claridad', 'Ligereza', 'Buen humor'],
      beneficios: [
        'Bajar la sensación de pesadez mental',
        'Encontrar salidas simples a pequeños líos',
        'Recordar que también puedes reírte de vez en cuando',
      ],
      usos: [
        'En tu escritorio cuando sientas saturación mental.',
        'Acompañando listas de pendientes para hacerlas más amables.',
        'En momentos donde necesites ver el lado ligero de algo.',
      ],
      afirmacion: 'Permito que mi mente se refresque y encuentre soluciones sencillas.',
      detalles: [
        {
          titulo: 'Listas más amables',
          descripcion:
            'Con el cuarzo limón cerca, reescribe tu lista de pendientes reduciéndola a lo esencial para hoy.',
          puntos: [
            'Separa lo urgente de lo que puede esperar.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-fantasma',
      nombre: 'Cuarzo fantasma',
      color: '#9ca3af',
      colorSuave: 'rgba(156, 163, 175, 0.6)',
      frase: 'El cuarzo fantasma honra las versiones pasadas de ti que ya quedaron atrás.',
      descripcion:
        'Con inclusiones internas que parecen sombras o montañas, se asocia con capas de tu historia, procesos concluidos y aprendizajes acumulados.',
      chakra: 'Todos (trabajo de historia personal)',
      propiedades: ['Integración', 'Memoria', 'Cierre'],
      beneficios: [
        'Reconocer cuánto has cambiado',
        'Cerrar ciclos con gratitud',
        'Dejar de pelearte con tu propia historia',
      ],
      usos: [
        'En rituales de fin de año o de ciclo.',
        'Cuando revisas fotos, diarios antiguos o recuerdos.',
        'En procesos terapéuticos donde miras hacia atrás.',
      ],
      afirmacion: 'Honro a todas las versiones que fui; gracias a ellas estoy aquí.',
      detalles: [
        {
          titulo: 'Línea de vida compasiva',
          descripcion:
            'Con el cuarzo fantasma, dibuja una línea de tu vida marcando no solo “errores”, sino también los momentos en que te cuidaste.',
          puntos: [
            'Equilibra logros y heridas para ver el cuadro completo.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-cherry',
      nombre: 'Cuarzo cherry',
      color: '#f97373',
      colorSuave: 'rgba(248, 113, 113, 0.55)',
      frase: 'El cuarzo cherry enciende la chispa del deseo y el disfrute.',
      descripcion:
        'Una variedad teñida o natural en tonos rojos suaves que se asocia con el placer, la alegría corporal y el juego.',
      chakra: 'Sacral',
      propiedades: ['Placer', 'Juego', 'Creatividad corporal'],
      beneficios: [
        'Reconectar con lo que disfrutas más allá de la productividad',
        'Abrir espacio a la sensualidad y el juego',
        'Quitarle peso a la idea de “merecer” disfrute',
      ],
      usos: [
        'En espacios donde bailas, te mueves o haces ejercicio.',
        'Cerca de objetos que asocies con tu lado más juguetón.',
        'En rituales dedicados solo a hacer algo porque sí.',
      ],
      afirmacion: 'También merezco placer y juego sin justificarlo.',
      detalles: [
        {
          titulo: 'Pequeños momentos de disfrute',
          descripcion:
            'Con el cuarzo cherry, haz una lista de cosas que te dan alegría gratuita y programa al menos una para esta semana.',
          puntos: [
            'No tienen que ser experiencias grandes; puede ser una canción, un postre, una caminata.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-hialino-master',
      nombre: 'Cuarzo hialino maestro',
      color: '#e5e7eb',
      colorSuave: 'rgba(209, 213, 219, 0.6)',
      frase: 'El cuarzo maestro sostiene visiones grandes y preguntas profundas.',
      descripcion:
        'Cristal claro de puntas definidas al que se le atribuye la capacidad de acompañar procesos de propósito vital y grandes preguntas existenciales.',
      chakra: 'Corona',
      propiedades: ['Propósito', 'Visión', 'Profundidad'],
      beneficios: [
        'Acompañar grandes decisiones de vida',
        'Sostener preguntas sin responderlas de inmediato',
        'Conectar micro acciones con macro visión',
      ],
      usos: [
        'En sesiones de visión a largo plazo (5-10 años).',
        'Al escribir sobre tu propósito o sentido de vida.',
        'Como pieza central de tu altar principal.',
      ],
      afirmacion: 'Puedo sostener grandes preguntas sin apresurar las respuestas.',
      detalles: [
        {
          titulo: 'Diálogo con tu yo futuro',
          descripcion:
            'Con el cuarzo maestro, escribe una carta desde tu yo de dentro de varios años hacia tu yo de hoy.',
          puntos: [
            'Permite que esa voz sea más amable que crítica.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-nieve',
      nombre: 'Cuarzo nieve',
      color: '#e5e7eb',
      colorSuave: 'rgba(243, 244, 246, 0.7)',
      frase: 'El cuarzo nieve invita al silencio y a la quietud interior.',
      descripcion:
        'Con inclusiones blancas y lechosas, se asocia con la pausa, el silencio y la claridad que llega cuando bajas el ruido.',
      chakra: 'Corona y corazón',
      propiedades: ['Silencio', 'Pausa', 'Pureza'],
      beneficios: [
        'Crear espacios libres de ruido',
        'Escuchar mejor tus necesidades reales',
        'Bajar el ritmo de estímulos y pantallas',
      ],
      usos: [
        'En una esquina sin pantallas de tu casa.',
        'En momentos donde decidas estar sin música ni notificaciones.',
        'En prácticas de respiración lenta antes de dormir.',
      ],
      afirmacion: 'El silencio también es una forma de cuidado.',
      detalles: [
        {
          titulo: 'Rincón sin pantallas',
          descripcion:
            'Pon el cuarzo nieve en un espacio donde te comprometas a no usar el móvil al menos unos minutos al día.',
          puntos: [
            'Deja que ese rincón sea solo para estar, no para producir.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-fresa',
      nombre: 'Cuarzo fresa',
      color: '#fb7185',
      colorSuave: 'rgba(248, 113, 113, 0.6)',
      frase: 'El cuarzo fresa endulza la manera en la que miras tus vínculos.',
      descripcion:
        'Se asocia con la dulzura, la complicidad y la capacidad de disfrutar vínculos ligeros y nutritivos.',
      chakra: 'Corazón',
      propiedades: ['Dulzura', 'Alegría en vínculos', 'Complicidad'],
      beneficios: [
        'Recordar la parte luminosa de tus relaciones',
        'Crear momentos de juego con gente querida',
        'Agradecer los vínculos que ya tienes hoy',
      ],
      usos: [
        'En encuentros con amistades o seres queridos.',
        'En rituales de agradecimiento por tus relaciones.',
        'Junto a fotos de personas importantes para ti.',
      ],
      afirmacion: 'Elijo nutrir vínculos que también me nutren a mí.',
      detalles: [
        {
          titulo: 'Agradecimiento a tus redes',
          descripcion:
            'Con el cuarzo fresa cerca, escribe los nombres de personas que han estado ahí para ti, aunque sea en cosas pequeñas.',
          puntos: [
            'Si lo sientes, envía un mensaje breve de gracias a alguna de ellas.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-verde-menta',
      nombre: 'Cuarzo verde menta',
      color: '#4ade80',
      colorSuave: 'rgba(74, 222, 128, 0.5)',
      frase: 'El cuarzo verde menta refresca el corazón agotado.',
      descripcion:
        'Variante muy suave del cuarzo verde asociada a la sensación de alivio después de haber llorado o liberado emociones intensas.',
      chakra: 'Corazón',
      propiedades: ['Alivio', 'Refresco emocional', 'Renovación suave'],
      beneficios: [
        'Sentir que puedes volver a respirar después de un llanto',
        'Suavizar el peso en el pecho',
        'Acompañar procesos de duelo con ternura',
      ],
      usos: [
        'Después de sesiones intensas de terapia o conversación.',
        'En tu cama tras un día emocionalmente cargado.',
        'En rituales donde te permitas llorar y luego descansar.',
      ],
      afirmacion: 'Puedo volver a respirar; estoy a salvo mientras siento.',
      detalles: [
        {
          titulo: 'Respirar después del llanto',
          descripcion:
            'Con el cuarzo verde menta en el pecho, toma tres respiraciones suaves después de llorar, sin exigirte “estar bien” de inmediato.',
          puntos: [
            'Permite que la piedra simbolice ese espacio entre sentir y seguir.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-humo-azul',
      nombre: 'Cuarzo humo azul',
      color: '#1e293b',
      colorSuave: 'rgba(30, 64, 175, 0.45)',
      frase: 'El cuarzo humo azul ayuda a procesar lo que nunca se dijo.',
      descripcion:
        'Combinación simbólica de cuarzo ahumado y tonos azulados, asociada a conversaciones pendientes y palabras guardadas.',
      chakra: 'Garganta y raíz',
      propiedades: ['Procesar lo no dicho', 'Liberación', 'Enraizamiento'],
      beneficios: [
        'Poner en palabras viejas historias silenciosas',
        'Liberar tensión en la mandíbula y cuello',
        'Encontrar formas seguras de expresarte',
      ],
      usos: [
        'En journals donde escribes cartas que no enviarás.',
        'Antes de sesiones de terapia donde toques temas delicados.',
        'En prácticas de sonido (cantar, tararear, susurrar).',
      ],
      afirmacion: 'Tengo derecho a dar espacio también a lo que nunca dije.',
      detalles: [
        {
          titulo: 'Cartas que no necesitas enviar',
          descripcion:
            'Con el cuarzo humo azul, escribe lo que nunca pudiste decirle a alguien, sin obligación de mostrárselo.',
          puntos: [
            'Luego decide si quieres quemar, guardar o romper esa carta como cierre simbólico.',
          ],
        },
      ],
    },
    {
      id: 'cuarzo-sol',
      nombre: 'Cuarzo sol',
      color: '#facc15',
      colorSuave: 'rgba(250, 204, 21, 0.6)',
      frase: 'El cuarzo sol te recuerda los días luminosos incluso en temporada de nubes.',
      descripcion:
        'Cuarzo con tonos dorados y cálidos asociado al optimismo realista y a la capacidad de sostener esperanza a largo plazo.',
      chakra: 'Plexo solar y corazón',
      propiedades: ['Esperanza', 'Vitalidad', 'Calidez'],
      beneficios: [
        'Mantener una luz encendida en procesos largos',
        'Recordar que las etapas difíciles también pasan',
        'Conectar con la alegría sencilla de estar vivo',
      ],
      usos: [
        'En ventanas donde entre la luz del sol.',
        'En rituales matutinos para empezar el día con intención.',
        'Cerca de objetos que te conecten con el verano o el calor.',
      ],
      afirmacion: 'Aunque hoy haya nubes, sé que el sol sigue estando ahí.',
      detalles: [
        {
          titulo: 'Ritual de amanecer simbólico',
          descripcion:
            'Con el cuarzo sol en la mano, define una pequeña acción que represente un “nuevo comienzo” para ti, aunque sea mínima.',
          puntos: [
            'Puede ser levantarte un poco antes, abrir la ventana o cambiar algo pequeño de tu rutina.',
          ],
        },
      ],
    },
  ]

  const reveal = {
    initial: { opacity: 0, y: 18, filter: 'blur(10px)' },
    whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: { once: true, amount: 0.35 },
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  }

  const [activeCrystalIndex, setActiveCrystalIndex] = useState(0)
  const sectionsRef = useRef([])

  useEffect(() => {
    const sections = sectionsRef.current.filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) {
          const index = sections.findIndex((sec) => sec === visible.target)
          if (index !== -1) {
            setActiveCrystalIndex(index)
          }
        }
      },
      {
        threshold: [0.3, 0.6],
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="page">
      <div
        className="wash"
        style={{ '--wash-color': crystals[activeCrystalIndex].color }}
      />

      <header className="top-nav">
        <div className="nav-inner">
          <a href="#top" className="nav-brand">
            <span className="nav-mark" />
            Cuarzos &amp; intención
          </a>
          <nav className="nav-links">
            <a href="#sobre-cuarzos">Sobre los cuarzos</a>
            {crystals.map((crystal) => (
              <a key={crystal.id} href={`#${crystal.id}`}>
                {crystal.nombre}
              </a>
            ))}
            <a href="#footer">Cierre</a>
          </nav>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-kicker">Energía, intención y belleza</p>
          <h1>Cuarzos que acompañan tu camino</h1>
          <p className="hero-subtitle">
            Una selección de cristales para armonizar tus espacios, elevar tu
            energía y recordarte la magia que habita en ti.
          </p>
          <div className="hero-cta">
            <a href="#amatista" className="hero-button primary">
              Explorar cuarzos
            </a>
            <a href="#footer" className="hero-button ghost">
              Ver mensaje final
            </a>
          </div>
        </div>
        <div className="hero-gradient" />
      </section>

      <section id="sobre-cuarzos" className="intro">
        <div className="intro-inner">
          <div className="intro-heading">
            <p className="intro-kicker">Antes de elegir un cuarzo</p>
            <h2>Qué son, para qué sirven y cómo trabajar con ellos</h2>
            <p className="intro-text">
              Los cuarzos son cristales que se han formado durante miles de
              años. Más allá de lo estético, muchas tradiciones los entienden
              como aliados energéticos: cada tipo vibra distinto y puede
              acompañar procesos emocionales, mentales y espirituales.
            </p>
          </div>
          <div className="intro-grid">
            <div className="intro-card">
              <h3>¿Qué pueden aportar?</h3>
              <ul>
                <li>Recordatorios físicos de la intención que quieres sostener.</li>
                <li>Amuletos de calma en espacios que suelen ser intensos.</li>
                <li>Anclas para tus rituales cotidianos (respirar, escribir, meditar).</li>
              </ul>
            </div>
            <div className="intro-card">
              <h3>Cómo elegir uno</h3>
              <ul>
                <li>Escucha qué necesitas hoy: calma, claridad, coraje, dulzura.</li>
                <li>Observa a cuál se va tu mirada primero, incluso sin leer su descripción.</li>
                <li>Confía en tu intuición antes que en las “reglas” externas.</li>
              </ul>
            </div>
            <div className="intro-card">
              <h3>Cómo usarlos</h3>
              <ul>
                <li>Definiendo una intención clara y sencilla.</li>
                <li>Colocándolos en lugares estratégicos: cama, escritorio, altar.</li>
                <li>Limpiándolos regularmente (humo, sonido, visualización de luz).</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <main>
        {crystals.map((crystal, index) => (
          <CrystalSection
            key={crystal.id}
            crystal={crystal}
            index={index}
            reveal={reveal}
            registerRef={(el) => {
              sectionsRef.current[index] = el
            }}
          />
        ))}
      </main>

      <footer id="footer" className="footer">
        <div className="footer-gradient" />
        <div className="footer-content">
          <p className="footer-overline">Cierre energético</p>
          <p className="footer-phrase">
            “Cada cuarzo es un recordatorio físico de la intención que eliges
            sostener: donde pones tu atención, florece tu energía.”
          </p>
          <p className="footer-note">
            Úsalos como anclas de presencia, rituales cotidianos y pequeños
            altares personales que te devuelvan siempre a ti.
          </p>
        </div>
      </footer>
    </div>
  )
}

function CrystalSection({ crystal, index, reveal, registerRef }) {
  const [slide, setSlide] = useState(0)
  const totalSlides = crystal.detalles?.length ?? 0

  const handleNext = () => {
    if (!totalSlides) return
    setSlide((prev) => (prev + 1) % totalSlides)
  }

  const handlePrev = () => {
    if (!totalSlides) return
    setSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  return (
    <motion.section
      id={crystal.id}
      className="crystal-section"
      initial={reveal.initial}
      whileInView={reveal.whileInView}
      viewport={reveal.viewport}
      transition={reveal.transition}
      ref={registerRef}
    >
      <div className="crystal-bg">
        <div
          className="crystal-gradient"
          style={{
            '--crystal-color': crystal.color,
            '--crystal-soft': crystal.colorSuave,
          }}
        />
      </div>
      <div className="crystal-inner">
        <div className="crystal-pill" aria-hidden="true" />
        <p className="crystal-tag">Cuarzo #{index + 1}</p>

        <div className="crystal-header">
          <div>
            <h2>{crystal.nombre}</h2>
            <p className="crystal-description">{crystal.descripcion}</p>
          </div>
          <div className="crystal-meta">
            <p className="meta-label">Chakra</p>
            <p className="meta-value">{crystal.chakra}</p>
            <div
              className="crystal-swatch"
              aria-hidden="true"
              style={{ '--crystal-color': crystal.color }}
            />
          </div>
        </div>

        <div className="crystal-grid">
          <div className="crystal-card">
            <h3>Propiedades</h3>
            <ul>
              {crystal.propiedades.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="crystal-card">
            <h3>Beneficios</h3>
            <ul>
              {crystal.beneficios.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="crystal-card wide">
            <h3>Cómo usarlo</h3>
            <ol>
              {crystal.usos.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </div>

        {totalSlides > 0 && (
          <div className="crystal-carousel">
            <div className="carousel-header">
              <p className="carousel-label">Profundiza con este cuarzo</p>
              <div className="carousel-controls">
                <button
                  type="button"
                  className="carousel-btn"
                  onClick={handlePrev}
                  aria-label="Anterior"
                >
                  ◀
                </button>
                <button
                  type="button"
                  className="carousel-btn"
                  onClick={handleNext}
                  aria-label="Siguiente"
                >
                  ▶
                </button>
              </div>
            </div>
            <div className="carousel-viewport">
              <div
                className="carousel-track"
                style={{
                  '--slide-index': slide,
                }}
              >
                {crystal.detalles.map((detalle, i) => (
                  <article
                    key={detalle.titulo}
                    className="carousel-slide"
                    aria-hidden={slide !== i}
                  >
                    <h4>{detalle.titulo}</h4>
                    <p className="carousel-text">{detalle.descripcion}</p>
                    {detalle.puntos && (
                      <ul>
                        {detalle.puntos.map((punto) => (
                          <li key={punto}>{punto}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
            <div className="carousel-dots" aria-hidden="true">
              {crystal.detalles.map((_, i) => (
                <span
                  key={i}
                  className={i === slide ? 'dot dot-active' : 'dot'}
                />
              ))}
            </div>
          </div>
        )}

        <div className="crystal-quoteWrap">
          <p className="crystal-quote">“{crystal.frase}”</p>
          <p className="crystal-affirmation">
            Afirmación: <span>{crystal.afirmacion}</span>
          </p>
        </div>
      </div>
    </motion.section>
  )
}

export default App
