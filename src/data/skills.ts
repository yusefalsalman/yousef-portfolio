import csharp from 'devicon/icons/csharp/csharp-original.svg';
import docker from 'devicon/icons/docker/docker-original.svg';
import dotnet from 'devicon/icons/dotnetcore/dotnetcore-original.svg';
import git from 'devicon/icons/git/git-original.svg';
import github from 'devicon/icons/github/github-original.svg';
import javascript from 'devicon/icons/javascript/javascript-original.svg';
import postgresql from 'devicon/icons/postgresql/postgresql-original.svg';
import postman from 'devicon/icons/postman/postman-original.svg';
import react from 'devicon/icons/react/react-original.svg';
import redux from 'devicon/icons/redux/redux-original.svg';
import sqlServer from 'devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg';
import swagger from 'devicon/icons/swagger/swagger-original.svg';
import tailwind from 'devicon/icons/tailwindcss/tailwindcss-original.svg';
import typescript from 'devicon/icons/typescript/typescript-original.svg';
import vercel from 'devicon/icons/vercel/vercel-original.svg';
import concurrency from '../assets/skills/concurrency.svg';
import dapper from '../assets/skills/dapper.png';
import efcore from '../assets/skills/efcore.svg';
import indexing from '../assets/skills/indexing.svg';
import jwt from '../assets/skills/jwt.svg';
import render from '../assets/skills/render.svg';
import transactions from '../assets/skills/transactions.svg';
import xunit from '../assets/skills/xunit.svg';

/** `icon` is the URL of the logo. Transactions, concurrency and indexing have no logo, so theirs are drawn. */
export interface Skill { name: string; icon: string }

export const SKILL_GROUPS: { name: string; skills: Skill[] }[] = [
  {
    name: 'Back end',
    skills: [
      { name: 'C#', icon: csharp },
      { name: 'ASP.NET Core', icon: dotnet },
      { name: 'EF Core', icon: efcore },
      { name: 'Dapper', icon: dapper },
      { name: 'JWT and roles', icon: jwt },
      { name: 'xUnit', icon: xunit },
    ],
  },
  {
    name: 'Data',
    skills: [
      { name: 'PostgreSQL', icon: postgresql },
      { name: 'SQL Server', icon: sqlServer },
      { name: 'Transactions', icon: transactions },
      { name: 'Concurrency', icon: concurrency },
      { name: 'Indexing', icon: indexing },
    ],
  },
  {
    name: 'Front end',
    skills: [
      { name: 'React', icon: react },
      { name: 'TypeScript', icon: typescript },
      { name: 'JavaScript', icon: javascript },
      { name: 'Tailwind CSS', icon: tailwind },
      { name: 'Redux', icon: redux },
    ],
  },
  {
    name: 'Tools',
    skills: [
      { name: 'Git', icon: git },
      { name: 'GitHub', icon: github },
      { name: 'Docker', icon: docker },
      { name: 'Swagger', icon: swagger },
      { name: 'Postman', icon: postman },
      { name: 'Vercel', icon: vercel },
      { name: 'Render', icon: render },
    ],
  },
];
