import { Store, Section } from '../types';

export const stores: Store[] = [
  { id: '1', name: 'Jumbo Las Condes', brand: 'jumbo', type: 'hipermercado' },
  { id: '2', name: 'Jumbo Providencia', brand: 'jumbo', type: 'supermercado' },
  { id: '3', name: 'Jumbo Express Centro', brand: 'jumbo', type: 'express' },
  { id: '4', name: 'Santa Isabel Ñuñoa', brand: 'santa-isabel', type: 'supermercado' },
  { id: '5', name: 'Santa Isabel Express', brand: 'santa-isabel', type: 'express' },
  { id: '6', name: 'Spid Providencia', brand: 'spid', type: 'express' },
];

export const sections: Section[] = [
  {
    id: 'carniceria',
    name: 'Carnicería',
    locations: [
      { id: 'vitrina-carnes', name: 'Vitrina de Carnes' },
      { id: 'camara-frio-carnes', name: 'Cámara de Frío Carnes' },
      { id: 'mesa-preparacion', name: 'Mesa de Preparación' },
    ],
    categories: [
      {
        id: 'reposicion-carnes',
        name: 'Reposición',
        tasks: [
          { id: 'reposicion-res', name: 'Reposición de carne de res' },
          { id: 'reposicion-cerdo', name: 'Reposición de carne de cerdo' },
          { id: 'reposicion-pollo', name: 'Reposición de pollo' },
        ]
      },
      {
        id: 'preparacion-carnes',
        name: 'Preparación',
        tasks: [
          { id: 'corte-carnes', name: 'Corte de carnes' },
          { id: 'marinado', name: 'Marinado de carnes' },
          { id: 'empaque-carnes', name: 'Empaque de productos' },
        ]
      },
    ]
  },
  {
    id: 'panaderia',
    name: 'Panadería',
    locations: [
      { id: 'horno-panaderia', name: 'Horno de Panadería' },
      { id: 'vitrina-panes', name: 'Vitrina de Panes' },
      { id: 'mesa-decoracion', name: 'Mesa de Decoración' },
    ],
    categories: [
      {
        id: 'fabricacion-panes',
        name: 'Fabricación de Panes',
        tasks: [
          { id: 'amasado', name: 'Amasado de pan' },
          { id: 'horneado-panes', name: 'Horneado de panes' },
          { id: 'enfriado-panes', name: 'Enfriado de panes' },
        ]
      },
      {
        id: 'creacion-tortas',
        name: 'Creación de Tortas',
        tasks: [
          { id: 'preparacion-masa-torta', name: 'Preparación de masa para torta' },
          { id: 'decoracion-tortas', name: 'Decoración de tortas' },
          { id: 'empaque-tortas', name: 'Empaque de tortas' },
        ]
      },
    ]
  },
  {
    id: 'lacteos',
    name: 'Lácteos',
    locations: [
      { id: 'pasillo-lacteos', name: 'Pasillo Lácteos' },
      { id: 'camara-frio-lacteos', name: 'Cámara de Frío Lácteos' },
      { id: 'vitrina-quesos', name: 'Vitrina de Quesos' },
    ],
    categories: [
      {
        id: 'reposicion-lacteos',
        name: 'Reposición',
        tasks: [
          { id: 'reposicion-yogures', name: 'Reposición de yogures en pasillo lácteos' },
          { id: 'reposicion-leche', name: 'Reposición de leche' },
          { id: 'reposicion-quesos', name: 'Reposición de quesos' },
        ]
      },
      {
        id: 'control-lacteos',
        name: 'Control de Calidad',
        tasks: [
          { id: 'revision-fechas', name: 'Revisión de fechas de vencimiento' },
          { id: 'control-temperatura', name: 'Control de temperatura' },
          { id: 'limpieza-vitrinas', name: 'Limpieza de vitrinas' },
        ]
      },
    ]
  },
  {
    id: 'fiambres',
    name: 'Fiambres',
    locations: [
      { id: 'vitrina-fiambres', name: 'Vitrina de Fiambres' },
      { id: 'cortadora-fiambres', name: 'Cortadora de Fiambres' },
      { id: 'almacen-fiambres', name: 'Almacén de Fiambres' },
    ],
    categories: [
      {
        id: 'atencion-cliente-fiambres',
        name: 'Atención al Cliente',
        tasks: [
          { id: 'corte-fiambres', name: 'Corte de fiambres y quesos' },
          { id: 'empaque-pedidos', name: 'Empaque de pedidos' },
          { id: 'asesoramiento-cliente', name: 'Asesoramiento a clientes' },
        ]
      },
    ]
  },
  {
    id: 'bodega',
    name: 'Bodega',
    locations: [
      { id: 'bodega-principal', name: 'Bodega Principal' },
      { id: 'zona-recepcion', name: 'Zona de Recepción' },
      { id: 'area-picking', name: 'Área de Picking' },
    ],
    categories: [
      {
        id: 'traslados',
        name: 'Traslados',
        tasks: [
          { id: 'traslado-mercaderia', name: 'Traslado de mercadería a góndolas' },
          { id: 'recepcion-productos', name: 'Recepción de productos' },
          { id: 'organizacion-bodega', name: 'Organización de bodega' },
        ]
      },
      {
        id: 'mermas',
        name: 'Control de Mermas',
        tasks: [
          { id: 'identificacion-mermas', name: 'Identificación de productos con merma' },
          { id: 'registro-mermas', name: 'Registro de mermas' },
          { id: 'disposicion-mermas', name: 'Disposición de productos con merma' },
        ]
      },
    ]
  },
  {
    id: 'pasillos',
    name: 'Pasillos',
    locations: [
      { id: 'pasillo-1', name: 'Pasillo 1' },
      { id: 'pasillo-2', name: 'Pasillo 2' },
      { id: 'pasillo-3', name: 'Pasillo 3' },
      { id: 'gondolas-centrales', name: 'Góndolas Centrales' },
    ],
    categories: [
      {
        id: 'reposicion-pasillos',
        name: 'Reposición',
        tasks: [
          { id: 'reposicion-gondolas', name: 'Reposición de góndolas' },
          { id: 'ordenamiento-productos', name: 'Ordenamiento de productos' },
          { id: 'limpieza-pasillos', name: 'Limpieza de pasillos' },
        ]
      },
      {
        id: 'mudas',
        name: 'Mudas y Exhibiciones',
        tasks: [
          { id: 'cambio-precios', name: 'Cambio de precios' },
          { id: 'nuevas-exhibiciones', name: 'Montaje de nuevas exhibiciones' },
          { id: 'reubicacion-productos', name: 'Reubicación de productos' },
        ]
      },
    ]
  },
];