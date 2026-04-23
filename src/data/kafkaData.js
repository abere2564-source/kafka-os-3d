// src/data/kafkaData.js

export const booksDatabase = {
    proceso: { 
        title: "El Proceso", 
        year: "1925", 
        img: "/placeholder-libro2.png", 
        synopsis: "Una mañana, sin haber hecho nada malo, Josef K. es arrestado. Nunca se le informa de qué se le acusa. A lo largo de un año, K. intenta desesperadamente navegar por un sistema judicial invisible, corrupto e ilógico que lo asfixia lentamente. Es la representación máxima de la impotencia humana frente a la burocracia aplastante." 
    },
    metamorfosis: { 
        title: "La Metamorfosis", 
        year: "1915", 
        img: "/placeholder-libro3.png", 
        synopsis: "«Al despertar Gregorio Samsa una mañana, tras un sueño intranquilo, se encontró en su cama convertido en un monstruoso insecto». Esta novela corta narra no solo la transformación física, sino el rechazo absoluto de su familia y la sociedad al dejar de ser un engranaje 'útil' para el sistema capitalista." 
    },
    castillo: { 
        title: "El Castillo", 
        year: "1926", 
        img: "/placeholder-libro1.png", 
        synopsis: "El agrimensor K. llega a un pueblo dominado por un castillo misterioso. Por más que lo intenta, las reglas absurdas, los funcionarios inaccesibles y la burocracia sin sentido le impiden siquiera acercarse al castillo para hacer su trabajo. Una obra sobre la alienación y la búsqueda interminable de un propósito." 
    }
};

export const lettersDatabase = [
    "Amor es que tú eres el cuchillo con el que hurgo en mí mismo; eso es amor.",
    "Estoy cansado, no puedo pensar en nada y solo quiero posar mi rostro en tu regazo, sentir tu mano sobre mi cabeza y quedarme así por toda la eternidad.",
    "A veces creo que no sé lo que es el amor, pero si el amor es tener miedo de perder a alguien, entonces te amo dolorosamente.",
    "Escrito está muy poco, pero tú lo eres todo. En ti he encontrado la paz que no hallaba en mí.",
    "Milena, tú eres para mí el mar y yo soy el pequeño barco de papel que navega en ti, a punto de hundirse, pero inmensamente feliz."
];

export const categoriesDatabase = {
    proceso: { 
        title: "El Proceso (Análisis)", 
        content: "<p>Considerada una de las obras cumbres del siglo XX. Kafka expone aquí el concepto de lo 'Kafkiano': situaciones donde el individuo se ve envuelto en un laberinto sin salida, dictado por reglas que nadie entiende pero que todos obedecen ciegamente.</p>" 
    },
    castillo: { 
        title: "El Castillo (Análisis)", 
        content: "<p>A diferencia de El Proceso donde la amenaza busca al protagonista, aquí el protagonista busca desesperadamente pertenecer a un sistema que lo ignora. Es una crítica a las jerarquías sociales y al poder absoluto inalcanzable.</p>" 
    },
    desaparecido: { 
        title: "El Desaparecido (América)", 
        content: "<p>Kafka nunca visitó Estados Unidos, pero escribió esta novela basándose en lo que leía. Narra el viaje de Karl Rossmann en un país hiperindustrializado, mostrando una visión satírica y a la vez trágica del 'sueño americano'.</p>" 
    },
    metamorfosis: { 
        title: "La Metamorfosis (Análisis)", 
        content: "<p>Más allá de lo fantástico, es un estudio profundo sobre la dinámica familiar tóxica. Cuando el proveedor de la familia pierde su capacidad de trabajar, el amor familiar se transforma en asco y repudio. Una obra adelantada a su tiempo sobre la depresión y la exclusión.</p>" 
    },
    relatos: { 
        title: "Relatos Cortos", 
        content: "<p>Kafka brilló en el formato corto. Sus relatos exploran la crueldad, el castigo y el absurdo. 'En la colonia penitenciaria' (sobre una máquina de tortura que tatúa la ley en el cuerpo del condenado) es quizás su cuento más aterrador y profético.</p>" 
    }
};