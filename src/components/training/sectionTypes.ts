export interface TrainingItem {
  label?: string;
  value?: string;
  detail?: string;
  title?: string;
  description?: string;
  question?: string;
  answer?: string;
}

export interface TrainingBlock {
  type: string;
  component?: string;
  id: string;
  eyebrow?: string;
  title?: string;
  variant?: string;
  description?: string;
  noticeTitle?: string;
  noticeDescription?: string;
  emptyMessage?: string;
  actionLabel?: string;
  items: TrainingItem[];
}

export interface ScheduleItem {
  startDate: string;
  scheduleSlug: string;
  title: string;
  dateLabel: string;
  status: string;
  venue: {
    name: string;
    address: string;
  };
}
