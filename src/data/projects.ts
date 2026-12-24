import booking from '../assets/projects/bookingSys.jpg';
import novaPay from '../assets/projects/NovaPay.jpg';
import wms from '../assets/projects/wms.jpg';

export interface Project {
  id: string;
  name: string;
  summary: string;
  details: string[];
  stack: string;
  github: string;
  live?: string;
  image?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'stores',
    name: 'Multi-Tenant E-Commerce',
    summary: 'Many stores share one database, and none of them can see the others.',
    details: [
      'Reads are filtered by store, and writes to another store are refused.',
      'Vendor access is checked on every request, so removing a vendor takes effect at once.',
      'Integration tests cover sign-in, sessions and store access.',
    ],
    stack: 'ASP.NET Core, Clean Architecture, MediatR, Identity, PostgreSQL',
    github: 'https://github.com/yusefalsalman/Multi-Tenant-E-Commerce-Platform',
  },
  {
    id: 'wms',
    name: 'Warehouse Management System',
    summary: 'Stock moves between warehouses without the count ever going wrong.',
    details: [
      'Transfers lock both stock rows in a fixed order, so two opposite transfers cannot deadlock.',
      'Every movement is written to an audit trail with the user who made it.',
      'Reports run on Dapper, and a background job flags low stock.',
    ],
    stack: 'ASP.NET Core, PostgreSQL, EF Core, Dapper, React, TypeScript',
    github: 'https://github.com/yusefalsalman/WMS_Solution',
    live: 'https://wms-solution.vercel.app',
    image: wms,
  },
  {
    id: 'novapay',
    name: 'NovaPay',
    summary: 'A digital wallet where every transfer has two sides, and both are recorded.',
    details: [
      'Each transfer posts a debit and a credit inside one database transaction.',
      'Concurrency tokens reject a transfer if the balance changed underneath it.',
      'Stripe handles top-ups, and a payment is only credited once.',
    ],
    stack: 'ASP.NET Core, PostgreSQL, EF Core, Stripe, React, TypeScript',
    github: 'https://github.com/yusefalsalman/NovaPay',
    live: 'https://nova-pay-rho.vercel.app/',
    image: novaPay,
  },
  {
    id: 'booking',
    name: 'LuxeStay Booking',
    summary: 'Guests find and reserve a hotel room, and admins run the inventory.',
    details: [
      'Room availability, reservations and nightly prices in one place.',
      'Guests and admins get separate, role-based access.',
      'Gemini suggests a room from what the guest describes.',
    ],
    stack: 'ASP.NET Core, PostgreSQL, EF Core, React, Tailwind CSS',
    github: 'https://github.com/yusefalsalman/Booking-System',
    live: 'https://yousefbookingsystem.netlify.app/',
    image: booking,
  },
];
