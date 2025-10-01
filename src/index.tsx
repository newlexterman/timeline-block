import { createRoot } from 'react-dom/client';
import TimelineBlock from './TimelineBlock';
import './index.scss';

const periods = [
  { label: 'Период 1', number: 10, events: [{ title: 'Событие 1', description: 'Описание 1' }] },
  { label: 'Период 2', number: 20, events: [{ title: 'Событие 2', description: 'Описание 2' }] },
  { label: 'Период 3', number: 30, events: [{ title: 'Событие 3', description: 'Описание 3' }] },
  { label: 'Период 4', number: 40, events: [{ title: 'Событие 4', description: 'Описание 4' }] },
  { label: 'Период 5', number: 50, events: [{ title: 'Событие 5', description: 'Описание 5' }] },
  { label: 'Период 6', number: 60, events: [{ title: 'Событие 6', description: 'Описание 6' }] },
];

const root = createRoot(document.getElementById('root')!);
root.render(<TimelineBlock periods={periods} />);
