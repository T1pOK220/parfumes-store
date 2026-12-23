export interface TableOrderProps{
 id:number;
 date:string;
 status:"Створено"|"Відправлено"|"В дорозі"|"Доставлено";
 sum:number;
}
export const orders: TableOrderProps[] = [
  {
    id: 1,
    date: "2026-12-01",
    status: "Доставлено",
    sum: 4250,
  },
  {
    id: 2,
    date: "2026-12-02",
    status: "Відправлено",
    sum: 7800,
  },
  {
    id: 3,
    date: "2026-12-03",
    status: "В дорозі",
    sum: 12500,
  },
  {
    id: 4,
    date: "2026-12-04",
    status: "Створено",
    sum: 3200,
  },
  {
    id: 5,
    date: "2026-12-05",
    status: "Доставлено",
    sum: 9600,
  },
  {
    id: 6,
    date: "2026-12-06",
    status: "Відправлено",
    sum: 5400,
  },
  {
    id: 7,
    date: "2026-12-07",
    status: "В дорозі",
    sum: 15800,
  },
  {
    id: 8,
    date: "2026-12-08",
    status: "Створено",
    sum: 6100,
  },
  {
    id: 9,
    date: "2026-12-09",
    status: "Доставлено",
    sum: 8900,
  },
  {
    id: 10,
    date: "2026-12-10",
    status: "В дорозі",
    sum: 11200,
  },
];