
import type { Module, GlossaryTerm, MatchingPair, OrderItem } from './types';

export const MODULES: Module[] = [
  {
    id: 'intro',
    title: '¿Qué es LRBA?',
    summary: 'Introducción a Lightweight Runtime Architecture for Batch (LRBA), sus principios fundamentales y su papel en el ecosistema de procesamiento de datos.',
    content: [
      { type: 'paragraph', text: 'Lightweight Runtime Architecture for Batch o LRBA es un runtime de arquitectura Ether para la implementación de procesos de negocio por lotes (batch). Está diseñado para manejar grandes datasets utilizando Spark y complementa otros motores existentes como APX Batch.' },
      { type: 'subtitle', text: 'Principios Básicos de LRBA' },
      { type: 'list', text: [
        'Construida sobre building blocks de IaaS Nextgen (x86) y plataformas de contenedores PaaS.',
        'Modelo de ejecución ligero basado en frameworks de código abierto como Spark.',
        'Facilita la ejecución paralela, la escalabilidad y el uso intensivo de memoria.',
        'Securización del acceso a fuentes de datos (datasources).',
        'Experiencia de desarrollo amigable con integración de herramientas Ether.',
        'Coexistencia de datos entre bases de datos operacionales (Ether y Legacy).',
        'Simplificación de desarrollos batch a través de aplicaciones simples (SQL para ETL) o Spark API.'
      ]},
    ],
    quiz: [
      {
        question: '¿Qué tecnología principal utiliza LRBA para manejar grandes datasets?',
        options: ['Hadoop', 'Spark', 'APX Batch', 'Nextgen'],
        correctAnswer: 1,
        explanation: 'LRBA utiliza Spark para manejar grandes datasets y complementa otros motores ya existentes como APX Batch.'
      },
      {
        question: '¿Cuál es uno de los principios de LRBA?',
        options: ['Ejecución en mainframes legacy', 'Uso intensivo de memoria y escalabilidad', 'Desarrollo complejo y con herramientas propietarias', 'Acceso no securizado a datos'],
        correctAnswer: 1,
        explanation: 'LRBA se basa en un framework que facilita la ejecución paralela, la escalabilidad y el uso intensivo de memoria.'
      },
      {
        question: '¿Sobre qué tipo de plataforma está construida LRBA?',
        options: ['Solo software como servicio (SaaS)', 'Plataformas de contenedores PaaS', 'Solo sistemas operativos Windows', 'Hardware específico de un solo proveedor'],
        correctAnswer: 1,
        explanation: 'LRBA está construida para ser ejecutada sobre la plataforma de contenedores PaaS en el ámbito IaaS Nextgen.'
      }
    ]
  },
  {
    id: 'concepts',
    title: 'Conceptos Clave de LRBA',
    summary: 'Explora los conceptos fundamentales como jobs, datasets, y las clases principales JobSparkBuilder y Transformer que forman la base de LRBA.',
    content: [
      { type: 'subtitle', text: 'Dataset' },
      { type: 'paragraph', text: 'Un "dataset" es el concepto más importante en el procesamiento de datos de LRBA. Es una colección de datos distribuidos con una estructura definida que reside en la memoria del proceso Spark. Un job LRBA siempre accede y transforma los datos a través de estos objetos dataset.' },
      { type: 'subtitle', text: 'Código de un Job LRBA Spark' },
      { type: 'paragraph', text: 'Un job LRBA tiene dos clases Java principales:' },
      { type: 'list', text: [
        'Clase JobSparkBuilder: Declara los "sources" (fuentes) y "targets" (destinos) de datos del job. Abstrae la ubicación física de la persistencia.',
        'Clase Transformer: Implementa la lógica de negocio o la transformación de los datos.'
      ]},
       { type: 'image', imageUrl: 'https://i.imgur.com/83p1y3z.png', caption: 'Diagrama de flujo de un Job LRBA Spark.' },
    ],
    quiz: [
      {
        question: '¿Qué clase Java se encarga de declarar los orígenes y destinos de datos en un job LRBA?',
        options: ['Transformer', 'MainClass', 'JobSparkBuilder', 'DatasetManager'],
        correctAnswer: 2,
        explanation: 'La clase JobSparkBuilder es la responsable de declarar los sources y targets de datos del job.'
      },
      {
        question: '¿Dónde reside un "dataset" en el proceso de Spark?',
        options: ['En el disco duro del servidor', 'En la memoria del proceso', 'En una base de datos externa', 'En un archivo de configuración'],
        correctAnswer: 1,
        explanation: 'Un dataset es una colección de datos distribuidos que reside en la memoria del proceso Spark.'
      },
      {
        question: 'La lógica de negocio y transformación de datos se implementa en la clase...',
        options: ['Transformer', 'JobSparkBuilder', 'SparkContext', 'LRBAConfig'],
        correctAnswer: 0,
        explanation: 'La clase Transformer es donde se implementa la transformación de datos o la lógica de negocio.'
      }
    ]
  },
  {
    id: 'execution',
    title: 'Fases de Ejecución de un Job',
    summary: 'Detalle de las fases secuenciales que componen la ejecución de un job LRBA Spark, desde la configuración inicial hasta la escritura final de los datos.',
    content: [
      { type: 'subtitle', text: 'El proceso de ejecución de un job LRBA tiene diferentes fases:' },
      { type: 'list', text: [
        '1. Setup: Configurar el ecosistema de Spark. Esta fase es implementada por la arquitectura.',
        '2. Prepare read: La arquitectura prepara los accesos a las fuentes de datos (sources) declaradas en JobSparkBuilder.',
        '3. Prepare Transformation: Se prepara el plan de ejecución de Spark (DAG) basado en el código de la clase Transformer.',
        '4. Prepare write: La arquitectura valida la salida de las transformaciones y los accesos a los targets declarados.',
        '5. Execute: Spark realiza la ejecución del plan (DAG) preparado en las fases anteriores.'
      ]},
    ],
    quiz: [
      {
        question: '¿En qué fase se utiliza la clase Transformer?',
        options: ['Setup', 'Prepare read', 'Prepare Transformation', 'Execute'],
        correctAnswer: 2,
        explanation: 'La fase de "Prepare Transformation" es la única que utiliza la clase Transformer para preparar el plan de ejecución (DAG).'
      },
      {
        question: '¿Qué fase es implementada por la arquitectura y no requiere código de aplicación específico?',
        options: ['Prepare read', 'Setup', 'Prepare write', 'Execute'],
        correctAnswer: 1,
        explanation: 'La fase de Setup es manejada enteramente por la arquitectura LRBA.'
      },
      {
        question: 'El plan de ejecución de Spark, conocido como DAG, se prepara en la fase de...',
        options: ['Prepare read', 'Prepare write', 'Execute', 'Prepare Transformation'],
        correctAnswer: 3,
        explanation: 'El DAG (Directed Acyclic Graph) se prepara durante la fase de Prepare Transformation.'
      }
    ]
  },
    {
    id: 'persistence',
    title: 'Usos de la Persistencia',
    summary: 'Descripción de los diferentes sistemas de almacenamiento que LRBA puede utilizar, incluyendo almacenamiento temporal en buckets (BTS), bases de datos relacionales y NoSQL.',
    content: [
      { type: 'subtitle', text: 'Bucket Temporary Storage (BTS - S3)' },
      { type: 'paragraph', text: 'Este almacenamiento se apoya en tecnología compatible con S3 como Scality Ring. Cubre la necesidad de almacenamiento temporal para archivos intermedios entre jobs y para intercambiar datos entre procesos batch.' },
      { type: 'subtitle', text: 'Bases de Datos Relacionales' },
      { type: 'paragraph', text: 'LRBA puede utilizar directamente bases de datos como DB2 en Mainframe y Oracle Nextgen para extracciones completas o incrementales de datos, o para carga de datos en modo "upsert".' },
      { type: 'subtitle', text: 'Bases de Datos NoSQL' },
      { type: 'paragraph', text: 'También se pueden utilizar bases de datos NoSQL como MongoDB Nextgen y ElasticSearch Nextgen, principalmente para la carga de datos desde otras fuentes.' },
    ],
    quiz: [
      {
        question: '¿Para qué se utiliza principalmente el Bucket Temporary Storage (BTS)?',
        options: ['Almacenamiento permanente de logs', 'Base de datos transaccional', 'Almacenamiento temporal de archivos intermedios entre jobs', 'Cache de la aplicación web'],
        correctAnswer: 2,
        explanation: 'BTS se utiliza para el almacenamiento temporal de archivos intermedios, permitiendo a los procesos intercambiar datos.'
      },
      {
        question: '¿Cuál de las siguientes bases de datos relacionales es mencionada como utilizable desde LRBA?',
        options: ['MySQL', 'PostgreSQL', 'DB2 en Mainframe', 'SQL Server'],
        correctAnswer: 2,
        explanation: 'El documento menciona explícitamente DB2 en Mainframe y Oracle Nextgen.'
      },
      {
        question: 'El modo de carga "upsert" significa:',
        options: ['Siempre borrar y reemplazar', 'Solo insertar nuevos registros', 'Insertar si no existe, actualizar si ya existe', 'Solo actualizar registros existentes'],
        correctAnswer: 2,
        explanation: 'Upsert es la combinación de "update" e "insert": se inserta un registro si no existe, y se actualiza si ya existe.'
      }
    ]
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
    { term: 'LRBA', definition: 'Lightweight Runtime Architecture for Batch. Un runtime para procesos de negocio por lotes que maneja grandes datasets con Spark.' },
    { term: 'Spark', definition: 'Un framework de código abierto para computación distribuida que es fundamental para el funcionamiento de LRBA.' },
    { term: 'Dataset', definition: 'En LRBA, es una colección de datos distribuidos con una estructura, que reside en la memoria del proceso Spark.' },
    { term: 'Job', definition: 'Un proceso de negocio por lotes implementado en la arquitectura LRBA.' },
    { term: 'JobSparkBuilder', definition: 'Clase Java principal en un job LRBA que declara las fuentes (sources) y destinos (targets) de los datos.' },
    { term: 'Transformer', definition: 'Clase Java principal en un job LRBA que implementa la lógica de negocio y la transformación de datos.' },
    { term: 'Source', definition: 'Una fuente de datos de origen para un job LRBA.' },
    { term: 'Target', definition: 'Un destino de datos para el resultado de un job LRBA.' },
    { term: 'DAG', definition: 'Directed Acyclic Graph (Grafo Acíclico Dirigido). Es el plan de ejecución que Spark crea a partir de las transformaciones definidas.' },
    { term: 'BTS', definition: 'Bucket Temporary Storage. Un sistema de almacenamiento de objetos compatible con S3 para archivos temporales e intermedios.' },
    { term: 'Upsert', definition: 'Una operación de base de datos que inserta un registro si no existe y lo actualiza si ya existe.' },
    { term: 'Atenea', definition: 'La consola de monitorización utilizada para acceder a la información y logs de los servicios Ether Cloud, incluyendo los jobs de LRBA.' },
];

export const MATCHING_GAME_PAIRS: MatchingPair[] = [
    { term: 'JobSparkBuilder', definition: 'Declara las fuentes y destinos de datos.' },
    { term: 'Transformer', definition: 'Implementa la lógica de negocio y transformación.' },
    { term: 'Dataset', definition: 'Colección de datos distribuida en memoria.' },
    { term: 'DAG', definition: 'Plan de ejecución de Spark.' },
    { term: 'BTS', definition: 'Almacenamiento temporal de objetos (S3).' },
    { term: 'Atenea', definition: 'Consola de monitorización y logs.' }
];

export const ORDERING_GAME_ITEMS: OrderItem[] = [
    { id: 1, text: 'Setup: Configurar el ecosistema de Spark.' },
    { id: 2, text: 'Prepare read: Preparar acceso a las fuentes de datos.' },
    { id: 3, text: 'Prepare Transformation: Crear el plan de ejecución (DAG).' },
    { id: 4, text: 'Prepare write: Validar la salida y los destinos.' },
    { id: 5, text: 'Execute: Spark ejecuta el DAG.' }
];
